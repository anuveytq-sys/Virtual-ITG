# VIRTUAL-ITG — REALITY PHYSICS LAB

> **Reality is the laboratory. Physics is the engine. Your hands are the controller.**

VIRTUAL-ITG is a browser-based physics and engineering laboratory for building, placing, manipulating, and studying virtual physical systems in a 3D environment and, on supported devices, in augmented reality (AR).

Its defining idea is simple: choose an object from a virtual workshop, place it in a 3D scene or on a detected real-world surface, and control it with natural hand movements. The simulation should respond to mathematical models of the physical world—not merely play pre-scripted animations.

This README describes the vision and roadmap. Planned features are not represented as already implemented. Each simulation will identify its level of fidelity, assumptions, and limitations.

---

## 1. Core vision

VIRTUAL-ITG brings together:

- **Physics-based simulation:** equations and numerical models govern motion and interactions.
- **Hand-first control:** camera-based hand tracking is the primary way to operate the laboratory.
- **3D workshop:** a library of spacecraft, vehicles, machines, structures, components, and experimental objects.
- **Augmented reality:** place virtual experiments onto detected real-world surfaces where supported.
- **Wearable holographic interface:** a translucent neon robotic arm fitted and controlled through gestures.
- **Expandable departments:** a shared physics foundation supports many branches of science and engineering.

The same experiment should work in a normal 3D viewport and, where supported, in AR. Both modes should use the same simulation model.

## 2. Hand-controlled laboratory

Hand interaction is the central control system, not an optional extra. The goal is for the user to operate the main experience with their hands rather than depending on a physical joystick or keyboard.

### Natural hand interactions

The planned camera-based hand-tracking system should support:

- Pointing at an object to highlight or select it.
- Pinching to grab, release, or confirm an action.
- Moving a hand to move a grabbed object.
- Wrist and coordinated hand movement to rotate objects.
- **Two-hand resizing:** move both hands apart to enlarge an object and closer together to shrink it.
- Holding, stretching, aligning, and positioning large objects with both hands.
- Configurable gestures for pause, resume, reset, and menus.
- Using one hand for a main control while the other adjusts a parameter or manipulates another object.
- Direct gesture interaction with virtual sliders, switches, levers, dials, and tools.

Gesture mappings should be configurable for each experiment. Calibration, clear visual feedback, confirmation for sensitive actions, adjustable sensitivity, and an easy pause-tracking control are important to prevent accidental inputs.

### Smoothness and responsiveness

Smooth hand control is a major engineering requirement:

- Stable tracking and low perceived input latency.
- Filtering and interpolation that reduce jitter without making controls feel delayed.
- Predictable grabbing, releasing, rotation, and two-hand scaling.
- Stable object placement.
- Clear feedback when a hand is lost or a gesture is not recognised.
- Adaptive rendering quality for different devices.

Actual smoothness depends on camera quality, lighting, device performance, browser support, and the tracking implementation. Frame rate and input latency should be measured and improved rather than promising identical performance on every device.

### AR surface placement

Where supported, the intended flow is:

1. Request camera permission.
2. Detect a suitable horizontal or vertical surface.
3. Display a placement indicator.
4. Choose an object from the workshop.
5. Place, rotate, and resize it using one or both hands.
6. Start the experiment and control it through gestures.
7. Move, reset, or remove the experiment.

WebXR hit testing can be investigated on compatible devices and browsers. If AR is unavailable, the application should fall back to a 3D viewport. If camera-based tracking is available, hand controls should remain usable in that mode.

A detected surface is a spatial reference for virtual content; it does not automatically reveal every physical property of a real table, floor, or room.

## 3. Wearable holographic robotic arm

A signature feature will be a futuristic, translucent neon robotic arm—an interactive virtual exoskeleton-style interface.

### Fitting and wearing interaction

1. Open the robotic-arm module from the workshop.
2. Display a detailed 3D arm with translucent surfaces, neon outlines, articulated joints, and mechanical details.
3. Use one hand to position the virtual arm over the other hand and forearm.
4. Use both hands to adjust its length, width, rotation, and alignment to the tracked arm.
5. Confirm the fit and enter operating mode.
6. Move the free hand and perform configured gestures to operate the virtual arm.
7. Return to fitting mode whenever repositioning or resizing is needed.

### Virtual robotic-arm functions

The articulated virtual arm should support:

- Opening and closing a virtual gripper.
- Grabbing, holding, lifting, and releasing workshop objects.
- Pushing, pulling, rotating, and repositioning objects.
- Pointing and selecting distant interface elements.
- Moving objects between marked locations.
- Activating virtual switches, panels, and experiment controls.
- Harmless holographic pulses or visual effects that activate virtual targets and interfaces.

The arm is a virtual simulation and visual interface, not a real powered device. Its movement should obey joint limits, collision rules, and the selected physics model. It is not intended to function as a weapon or launch harmful projectiles.

### Visual design

- Translucent glass-like or holographic materials.
- Neon edge lighting and detailed mechanical joints.
- Visible joint articulation and motion trails.
- Optional overlays for joint angles and control state.
- Separate fitting and operating modes.
- Adjustable appearance, scale, and visual intensity.

## 4. Simulation departments

Each experiment should expose meaningful variables, explain its model, and provide graphs or measurements where useful.

### A. Spaceflight and rocket engineering

- Rocket launch and ascent.
- Starship-style launch, flight, and landing studies.
- Falcon 9-style booster recovery and landing studies.
- Multi-stage rocket separation and staging.
- Thrust, fuel consumption, and changing vehicle mass.
- Atmospheric drag and aerodynamic heating models.
- Re-entry and controlled descent.
- Satellite deployment and orbit insertion.
- Satellite orbit, transfer, and end-of-mission descent studies.
- Moon landing and lunar ascent.
- Mars landing and entry-descent-landing studies.
- Spacecraft docking and rendezvous.
- Orbital mechanics and transfer trajectories.
- Escape velocity and gravity-assist experiments.
- Payload mass and launch-performance comparisons.

Use documented public information or clearly labelled estimates for vehicle parameters. Do not claim to reproduce confidential flight software, exact proprietary hardware, or operational control systems.

### B. Automotive and vehicle physics

- Acceleration, braking, steering, cornering, and tyre grip.
- Suspension, weight transfer, and vehicle stability.
- Aerodynamic drag and downforce.
- Wet, dry, and low-friction surface comparisons.
- Stopping distance and reaction-time studies.
- Rollover and stability studies.
- Crash-prevention and collision-avoidance systems.
- Simplified crash-energy absorption and crumple-zone models.
- Seatbelt and occupant-restraint concepts at an educational level.
- F1-style racing dynamics and vehicle setup comparisons.
- Electric motors, regenerative braking, and battery-mass effects.

Safety experiments are for virtual learning and must not encourage real-world crash testing or unsafe driving.

### C. Aircraft and aerodynamics

- Fixed-wing takeoff and landing.
- Lift, drag, and angle of attack.
- Wing shape and airfoil comparisons.
- Glider flight and helicopter rotor behaviour.
- Aircraft stability and control surfaces.
- Wind-tunnel experiments.
- Turbulence and crosswind studies.
- Propeller and jet-thrust concepts.
- Compressible airflow and supersonic-flow demonstrations.

### D. Mechanical engineering and robotics

- Gear trains, gear ratios, pulleys, levers, and linkages.
- Springs, dampers, pendulums, torque, and flywheels.
- Hydraulic and pneumatic systems.
- Motors and generators.
- Robotic arms, articulated mechanisms, and grippers.
- Object manipulation and balancing robots.
- Build-your-own-machine experiments using workshop components.

### E. Electricity and electromagnetism

- Series and parallel circuits.
- Voltage, current, resistance, and electrical power.
- Capacitors and inductors.
- Magnetic fields and electromagnets.
- Electromagnetic induction.
- Electric motors and generators.
- Transformers.
- Wave and field visualisations.

### F. Planetary and gravitational physics

- Solar-system motion and planetary orbits.
- Two-body and three-body problems.
- Gravity and escape velocity.
- Asteroid and comet trajectories.
- Tidal effects and satellite orbits.
- Orbital transfers and gravity-assist manoeuvres.
- Gravitational-lensing visualisations.

### G. Fluids and thermal physics

- Fluid pressure and flow.
- Bernoulli-principle demonstrations.
- Pipe-flow experiments.
- Turbines and pumps.
- Buoyancy and floating objects.
- Convection, conduction, and radiation.
- Heat transfer and cooling.
- Gas expansion and compression.
- Liquid mixing and flow visualisation.
- Wind and water-flow experiments.

### H. Materials and structural engineering

- Stress and strain.
- Elastic and plastic deformation.
- Beam bending, tension, and compression.
- Vibration and resonance.
- Bridge and building load studies.
- Thermal expansion.
- Material-property comparisons.
- Buckling, structural stability, and simplified failure models.

### I. Earth and environmental systems

- Earthquake-wave propagation.
- Seismic building-response demonstrations.
- Tsunami propagation models.
- Volcanic processes and plume visualisations.
- Atmospheric circulation and weather-system fundamentals.
- Ocean currents.
- Wind-turbine performance.
- Hydroelectric dams and turbines.
- Solar-panel orientation and energy output.

These are educational models. Complex natural events require carefully selected assumptions and should not be presented as precise local forecasts.

### J. Optics, waves, and modern physics

- Reflection and refraction.
- Lenses and mirrors.
- Interference and diffraction.
- Sound waves and resonance.
- Doppler-effect demonstrations.
- Polarisation.
- Introductory quantum experiments and probability visualisations.
- Particle-accelerator concepts at an educational level.

## 5. Physics engine: equations before visuals

The renderer displays the experiment; the physics engine determines what happens. Different departments require different mathematical models and numerical methods. One simplified formula cannot accurately represent every system.

### Foundational mechanics

Newton's second law:

\[
\vec F_{net}=m\vec a
\]

Constant-acceleration position update:

\[
\vec x_{t+\Delta t}=\vec x_t+\vec v_t\Delta t+\frac{1}{2}\vec a_t(\Delta t)^2
\]

Velocity update:

\[
\vec v_{t+\Delta t}=\vec v_t+\vec a_t\Delta t
\]

The engine should also support suitable models for momentum, angular motion, energy, friction, drag, collisions, torque, and constraints.

### Rocket model

Depending on the experiment, a rocket model may account for:

- Thrust and thrust direction.
- Vehicle mass changing as propellant is consumed.
- Gravity and altitude.
- Atmospheric density and drag.
- Fuel mass and propellant flow.
- Vehicle orientation and rotational motion.
- Stage separation and changing vehicle configuration.

The fidelity of each model must be stated. A simplified educational model must not be labelled a complete flight-dynamics model.

### Vehicle model

Depending on the experiment, vehicle simulations may include translational and rotational motion, tyre-road force limits, braking and steering inputs, aerodynamic forces, suspension approximations, contact response, and energy absorption.

### Numerical reliability

- Use consistent physical units.
- Use a controlled simulation timestep.
- Choose numerical integrators appropriate to the model.
- Add validation tests for known cases.
- Check conservation laws where applicable.
- Show assumptions, simplifications, and parameter sources.
- Separate simulation state from visual rendering.
- Support pause, single-step, reset, and replay.

## 6. Workshop and object manipulation

The workshop is the object library for the entire experience. Users should be able to:

- Browse objects by department.
- Select an object with a pointing or pinch gesture.
- Place it in the 3D scene or supported AR space.
- Move and rotate it naturally.
- Resize it with two hands.
- Assemble systems from multiple components.
- Connect compatible parts.
- Save an experiment layout.
- Reset an experiment to its initial state.

Objects should have meaningful properties such as mass, dimensions, material, collision shape, and simulation-specific parameters. Visual scale and physical scale must be handled deliberately so resizing a model does not silently produce misleading physics.

## 7. Experiment controls and learning tools

Every experiment should offer useful ways to inspect what is happening:

- Live values for position, velocity, acceleration, force, mass, energy, and other relevant variables.
- Graphs against time.
- Pause, resume, reset, and single-step controls.
- Adjustable experiment parameters.
- Before-and-after comparisons.
- Multiple trial runs with different settings.
- Explanations of the equations used.
- A record of assumptions and parameter sources.
- Educational, advanced, and engineering-oriented levels where appropriate.

A future AI physics instructor may explain the current experiment and interpret graphs. Its explanations should be grounded in the actual model state and equations.

## 8. Interface direction

The interface should feel like a futuristic engineering workspace without hiding important controls.

Planned areas:

- **Main viewport:** the 3D or AR experiment.
- **Workshop panel:** objects and components.
- **Experiment panel:** variables and configuration.
- **Physics monitor:** live values and graphs.
- **Hand-tracking indicator:** tracking state, recognised gesture, and calibration.
- **Robotic-arm panel:** fitting, joint status, and gesture mapping.
- **Experiment console:** model notes, warnings, and event history.

Support fullscreen mode, resizable panels, clear visual hierarchy, and mobile-friendly layouts.

## 9. Proposed technical direction

The stack will be selected and validated during development. Initial candidates:

| Area | Candidate technologies |
|---|---|
| Application | HTML, CSS, TypeScript, JavaScript |
| 3D rendering | Three.js |
| AR | WebXR and hit testing where supported |
| Hand tracking | MediaPipe hand landmark tracking or a suitable browser-compatible alternative |
| Physics | Custom domain solvers plus suitable physics libraries |
| Graphs | Plotly.js or another interactive chart library |
| Local experiment storage | IndexedDB |
| Initial hosting | GitHub Pages |

Three.js is a rendering layer, not the physics engine. Keep the simulation layer separate so the same physical model can run in the 3D viewport and AR mode.

Browser camera access normally requires a secure context and user permission. AR and hand-tracking support varies by device and browser, so capability detection and graceful fallbacks are essential.

## 10. Development roadmap

Build and validate the project in stages instead of attempting every advanced feature at once.

### Phase 1 — Laboratory foundation
- Establish the application structure and interface.
- Build the 3D viewport and workshop.
- Create the common simulation-state architecture.
- Implement foundational motion, forces, collisions, and object properties.
- Add pause, reset, stepping, and basic graphs.

### Phase 2 — Hand-first interaction
- Add camera permission and hand tracking.
- Implement selection, pinch-to-grab, movement, and release.
- Add rotation and two-hand resizing.
- Add calibration, smoothing, gesture feedback, and tracking-loss handling.
- Make the main interface operable through gestures.

### Phase 3 — AR placement
- Add supported surface detection and placement.
- Place workshop objects into the real environment.
- Share simulation state between AR and 3D modes.
- Add fallback behaviour for unsupported devices.

### Phase 4 — Wearable holographic robotic arm
- Model the detailed translucent neon arm.
- Build fitting and resizing interactions.
- Add articulated joints and gesture mapping.
- Connect the virtual arm to workshop object manipulation.
- Add safe virtual tool interactions and visual effects.

### Phase 5 — Spaceflight department
- Build foundational rocket and orbital models.
- Add launch, staging, ascent, and landing experiments.
- Add booster recovery, satellite deployment, and spacecraft manoeuvres.
- Add lunar and Mars landing studies.
- Validate each model and document its fidelity.

### Phase 6 — Engineering departments
- Add automotive, aircraft, mechanical, electrical, fluid, thermal, and structural experiments.
- Build reusable components and parameter systems.
- Add more graphs, comparisons, and educational explanations.

### Phase 7 — Advanced laboratory
- Add user-created experiments.
- Add experiment sharing and saved configurations.
- Add AI-assisted explanations.
- Explore collaborative or multiplayer laboratories.
- Improve solver fidelity and performance.

## 11. Additional future ideas

Possible future modules include:

- Magnetic levitation.
- Space-elevator concept studies.
- Wind farms and renewable-energy systems.
- Solar-system formation visualisations.
- Robotic balance and walking mechanisms.
- Bridge and tower design challenges.
- Heat engines and refrigeration cycles.
- Optical instruments.
- Wave tanks and coastal-process models.
- Energy storage and power-grid concepts.
- Material testing and engineering design challenges.

## 12. Accuracy, safety, and transparency

VIRTUAL-ITG should make science understandable without pretending every simulation is a perfect copy of reality.

- Identify whether a model is conceptual, educational, or higher-fidelity.
- Document equations, assumptions, and parameter sources.
- Distinguish measured values from estimates.
- Explain when a model omits important real-world effects.
- Do not present virtual safety demonstrations as real-world engineering certification.
- Keep physical experiments virtual and do not encourage dangerous real-world tests.
- Treat camera and hand-tracking data with care: request permission, process only what is needed, and explain any data storage.

## 13. Project principle

**A simulation should not merely look real. Its behaviour should come from a clearly described model of the real system.**

The long-term goal is an immersive, hand-controlled reality physics laboratory where users can build experiments, manipulate virtual machines as though they were tangible, and understand the science behind every movement.

---

**Project:** VIRTUAL-ITG — REALITY PHYSICS LAB  
**Primary interaction:** Camera-based hand tracking  
**Experience modes:** 3D viewport and supported augmented reality  
**Core focus:** Physics, engineering, robotics, spaceflight, and interactive experimentation
