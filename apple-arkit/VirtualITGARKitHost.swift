import UIKit
import WebKit
import ARKit
import SceneKit

/// Native iOS surface-detection host for the existing Virtual-ITG website.
/// Add this file to an iOS app target and set this controller as the root view controller.
/// Info.plist must contain NSCameraUsageDescription.
final class VirtualITGARKitHost: UIViewController, ARSCNViewDelegate, WKScriptMessageHandler {
    private let arView = ARSCNView(frame: .zero)
    private var webView: WKWebView!
    private var activePlane: ARPlaneAnchor?
    private var stableFrames = 0
    private var lastBridgeUpdate: TimeInterval = 0
    private let siteURL = URL(string: "https://anuveytq-sys.github.io/Virtual-ITG/")!

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black

        arView.frame = view.bounds
        arView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        arView.delegate = self
        arView.automaticallyUpdatesLighting = true
        view.addSubview(arView)

        let controller = WKUserContentController()
        controller.add(self, name: "virtualITGARKit")
        let config = WKWebViewConfiguration()
        config.userContentController = controller

        webView = WKWebView(frame: view.bounds, configuration: config)
        webView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear
        webView.scrollView.isScrollEnabled = false
        view.addSubview(webView)
        webView.load(URLRequest(url: siteURL))
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        guard ARWorldTrackingConfiguration.isSupported else {
            sendStatus("ARKit world tracking is unavailable on this device.")
            return
        }
        let configuration = ARWorldTrackingConfiguration()
        configuration.planeDetection = [.horizontal]
        configuration.environmentTexturing = .automatic
        arView.session.run(configuration, options: [.resetTracking, .removeExistingAnchors])
    }

    override func viewWillDisappear(_ animated: Bool) {
        super.viewWillDisappear(animated)
        arView.session.pause()
    }

    deinit {
        webView?.configuration.userContentController.removeScriptMessageHandler(forName: "virtualITGARKit")
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let type = body["type"] as? String,
              type == "startPlaneDetection" else { return }
        // ARKit is already running; the message confirms that the website is ready
        // to receive the native plane/camera frames.
    }

    func renderer(_ renderer: SCNSceneRenderer, updateAtTime time: TimeInterval) {
        guard time - lastBridgeUpdate >= 1.0 / 15.0,
              let frame = arView.session.currentFrame else { return }
        lastBridgeUpdate = time

        let plane = frame.anchors
            .compactMap { $0 as? ARPlaneAnchor }
            .first { $0.alignment == .horizontal && $0.extent.x >= 0.18 && $0.extent.z >= 0.18 }

        if let plane {
            if activePlane?.identifier == plane.identifier {
                stableFrames = min(stableFrames + 1, 30)
            } else {
                activePlane = plane
                stableFrames = 1
            }
        } else {
            activePlane = nil
            stableFrames = 0
        }

        let viewport = CGSize(width: max(view.bounds.width, 1), height: max(view.bounds.height, 1))
        let projection = frame.camera.projectionMatrix(for: viewport, orientation: .portrait,
                                                       zNear: 0.01, zFar: 100)
        var payload: [String: Any] = [
            "cameraTransform": matrixArray(frame.camera.transform),
            "projectionMatrix": matrixArray(projection),
            "stable": false
        ]

        if let plane = activePlane {
            payload["planeTransform"] = matrixArray(plane.transform)
            payload["planeExtent"] = [plane.extent.x, plane.extent.z]
            payload["stable"] = stableFrames >= 8
        }

        guard JSONSerialization.isValidJSONObject(payload),
              let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }

        DispatchQueue.main.async { [weak self] in
            self?.webView.evaluateJavaScript(
                "window.dispatchEvent(new CustomEvent('virtualitg:arkit-frame',{detail:\(json)}));",
                completionHandler: nil
            )
        }
    }

    private func sendStatus(_ message: String) {
        let safe = message.replacingOccurrences(of: "'", with: "\\'")
        webView?.evaluateJavaScript("window.dispatchEvent(new CustomEvent('virtualitg:arkit-status',{detail:'\(safe)'}));",
                                    completionHandler: nil)
    }

    private func matrixArray(_ m: simd_float4x4) -> [Float] {
        [
            m.columns.0.x, m.columns.0.y, m.columns.0.z, m.columns.0.w,
            m.columns.1.x, m.columns.1.y, m.columns.1.z, m.columns.1.w,
            m.columns.2.x, m.columns.2.y, m.columns.2.z, m.columns.2.w,
            m.columns.3.x, m.columns.3.y, m.columns.3.z, m.columns.3.w
        ]
    }
}
