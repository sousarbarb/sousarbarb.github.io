# Research

My research is on Autonomous Mobile Robots (AMRs) for industrial environments,
mainly on localization and mapping, calibration, and control.
Most of this work was developed at
[CRIIS - Centre for Robotics in Industry and Intelligent Systems](https://www.inesctec.pt/en/centres/criis/)
from [INESC TEC](https://www.inesctec.pt/en/) and in the scope of my PhD in
Electrical and Computers Engineering (ECE) at the
[Faculty of Engineering, University of Porto (FEUP)](https://sigarra.up.pt/feup/en/).

| Topic                                        | Focus                                                               | Main results                            |
| -------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------- |
| [SLAM](#slam)                                | Distance map-based registration, dynamic environments, benchmarking | RicoSLAM, IILABS 3D dataset             |
| [Robot calibration](#calibration)            | Wheeled odometry, extrinsic parameters of sensors                   | OptiOdom                                |
| [Control systems](#control)                  | Pose control of omnidirectional robots, motor control               | Pose controller, CANopen driver         |
| [Multimodal perception](#perception)         | Integration of 2D/3D LiDAR, RGBD cameras, and wheeled odometry      | Hangfa Discovery Q2 perception platform |
| [Autonomous intralogistics](#intralogistics) | Container unloading, load detection, teleoperation over 5G          | CARGO, 5G teleoperation pilot           |
| [Competitions and education](#competitions)  | Robot@Factory 4.0, Dragster, hands-on learning                      | Open-source framework, Best Paper Award |

## Simultaneous Localization and Mapping (SLAM) { #slam }

SLAM is the main topic of my research and of my PhD Thesis,
_RicoSLAM: Localization and Mapping in Dynamic Environments_, approved in
September 2026.
On a factory floor, the people, vehicles, and materials around the robot are
constantly moving.
A SLAM algorithm must deal with these changes while tracking the robot, and the
resulting map should keep only the static parts of the environment.

- **Point cloud registration:** 2D laser scans are registered on precomputed
  unsigned distance maps, replacing the nearest-neighbor search of the Iterative
  Closest Point (ICP) with up to O(1) lookups.
  Part of this work was developed with Prof. Dr. Giorgio Grisetti, during my
  visiting research period at
  [Sapienza Università di Roma](https://www.uniroma1.it/en/)
  (February 2024 — July 2024)
- **Graph SLAM:** the back-end of
  [RicoSLAM](open-source.md#ricoslam-localization-and-mapping-in-dynamic-environments)
  is a factor graph with loop closure detection, a relocalization policy that
  bounds the growth of the graph, and a global bundle adjustment formulation
  based on distance maps
- **Dynamic environments:** ray tracing removes the dynamic observations both
  online, from the local map of each keyframe, and offline, from the 2D occupancy
  grid map
- **Long-term operation:** a
  [systematic literature review](open-source.md#a-systematic-literature-review-on-long-term-localization-and-mapping-for-mobile-robots)
  of 142 works on long-term localization and mapping, covering appearance
  invariance, environment dynamics, map size, multi-session, and computational
  topics
- **Feature extraction:** a
  [corner-like detector](open-source.md#line-fitting-based-corner-like-detector-for-2d-laser-scanners-data)
  for 2D laser scanners based on line fitting, evaluated in multiple
  distance-based scales
- **Benchmarking:** co-creation of the IILABS 3D dataset, which includes data
  from four 3D LiDARs, an IMU, and wheeled odometry, with millimeter-precision
  ground-truth from the OptiTrack motion capture system.
  The dataset was used to benchmark nine state-of-the-art LiDAR odometry and SLAM
  algorithms

In the experiments performed on the four planar sequences considered from
IILABS 3D, RicoSLAM obtained the lowest absolute trajectory error compared to
GMapping and SLAM Toolbox.
In the scope of
[GreenAuto](projects.md#greenauto-green-innovation-for-the-automotive-industry)
and related projects, I also deployed and tuned SLAM algorithms (Cartographer,
GMapping, RicoSLAM, and SLAM Toolbox) and INESC TEC's autonomous navigation stack
on-site at six industrial companies.

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/9MO4jHxiwLw"
    title="SLAM with RicoSLAM on the IILABS 3D loop sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=9MO4jHxiwLw">SLAM on the IILABS 3D loop sequence</a> with RicoSLAM</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/JfbKrM1Ffgs"
    title="Dynamics removal with RicoSLAM on the Flowbotic data"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=JfbKrM1Ffgs">Dynamics removal on the Flowbotic data</a> with RicoSLAM</figcaption>
</figure>
</div>

Publications:

- _RicoSLAM: Localization and Mapping in Dynamic Environments_
  (PhD Thesis, 2026)
  [[url]](https://doi.org/10.13140/RG.2.2.14980.28806)
  [[github]](https://github.com/INESCTEC/ricoslam)
- _Unsigned Distance Maps on 2D Point Cloud Registration_
  (ROBOT 2026, to appear)
  [[preprint]](https://doi.org/10.48550/arXiv.2609.25932)
- _Indoor Benchmark of 3D LiDAR SLAM at iilab - Industry and Innovation Laboratory_
  (IEEE Access, 2025)
  [[doi]](https://doi.org/10.1109/ACCESS.2025.3643753)
  [[dataset]](https://doi.org/10.25747/VHNJ-WM80)
- _Line Fitting-Based Corner-Like Detector for 2D Laser Scanners Data_
  (ICARA 2024, **Best Presenter Award** in the session)
  [[doi]](https://doi.org/10.1109/ICARA60736.2024.10553006)
- _A systematic literature review on long-term localization and mapping for_
  _mobile robots_
  (Journal of Field Robotics, 2023)
  [[doi]](https://doi.org/10.1002/rob.22170)

## Robot calibration { #calibration }

The accuracy of localization and mapping also depends on the parameters of the
robot itself.
Errors in the kinematic parameters accumulate in the wheeled odometry, while
errors in the pose of a sensor relative to the robot affect all of its
observations.
I started working on both problems in my M.Sc. Thesis, which received the
**ABB 2020 Award**, and later in the research on the automatic calibration of
sensory systems within
[GreenAuto](projects.md#greenauto-green-innovation-for-the-automotive-industry).

- **Odometry calibration:**
  [OptiOdom](open-source.md#optiodom-a-generic-approach-for-odometry-calibration-of-wheeled-mobile-robots)
  estimates the kinematic parameters of differential drive, tricycle, and
  omnidirectional robots using only their position data.
  The method is based on optimization (iRprop-) and does not require a specific
  calibration path.
  In the experiments with four robots, it improved the odometry accuracy over
  the existing methods
- **Extrinsic sensor calibration:** estimation of the pose of the onboard
  sensors relative to the robot, including a short review of the existing
  methods for mobile robots

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/vQiXODcl8AM"
    title="OptiOdom: circular calibration path for differential and tricycle robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=vQiXODcl8AM">Circular calibration path</a> of OptiOdom for differential and
  tricycle robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/CvF51IZsQmI"
    title="OptiOdom: circular calibration path for omnidirectional robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=CvF51IZsQmI">Circular calibration path</a> of OptiOdom for omnidirectional
  robots</figcaption>
</figure>
</div>

Publications:

- _OptiOdom: a Generic Approach for Odometry Calibration of Wheeled Mobile Robots_
  (Journal of Intelligent & Robotic Systems, 2022)
  [[doi]](https://doi.org/10.1007/s10846-022-01630-3)
  [[github]](https://github.com/sousarbarb/optiodom)
- _Extrinsic Sensor Calibration Methods for Mobile Robots: A Short Review_
  (CONTROLO 2020)
  [[doi]](https://doi.org/10.1007/978-3-030-58653-9_54)
- _Evolution of Odometry Calibration Methods for Ground Mobile Robots_
  (ICARSC 2020)
  [[doi]](https://doi.org/10.1109/ICARSC49921.2020.9096154)
- _Odometry and Extrinsic Sensor Calibration on Mobile Robots_
  (M.Sc. Thesis, 2020)
  [[url]](https://doi.org/10.13140/RG.2.2.27052.28802)

## Control systems { #control }

Omnidirectional robots can control their position and orientation independently,
which is useful in tasks where the robot must reach a given pose at a given
time.

- **Pose control of omnidirectional robots:** the proposed controller combines
  Proportional-Integrative (PI), Proportional-Derivative (PD), and Feed-Forward
  (FF) controllers to follow a trajectory in space and in time.
  The future trajectory is approximated by parametric polynomials to compute the
  derivatives needed in the FF.
  In simulation, the controller achieved better results than a PD-only and a
  generic GoToXY controller
- **Kinematics of wheeled robots:** a
  [ROS package](open-source.md#robot-pose-estimation-based-on-wheeled-odometry)
  for differential drive and omnidirectional robots that converts velocity
  commands into wheel speed references, scaling the velocities of the robot when
  a wheel would exceed its maximum speed
- **Motor control:** a CANopen (CiA 402) driver for the wheel velocity control of
  differential robots and the position reference of tricycle robots and
  forklifts, developed in the scope of
  [PRODUTECH R3](projects.md#produtech-r3-recovery-resilience-reindustrialisation-production-technologies-cluster-mobilising-agenda-for-reindustrialisation)
  and deployed on 10+ AMRs from INESC TEC and
  [JPM Industry](https://jpm.pt/en/)
- **Multivariable control of manipulators:** inverse dynamics control of a
  3-link SCARA, studied during my PhD and introduced as a new topic in the
  [Industrial Robotics](teaching.md#industrial-robotics) course

Publications:

- _A Pose Control Algorithm for Omnidirectional Robots_
  (ICARSC 2021)
  [[doi]](https://doi.org/10.1109/ICARSC52212.2021.9429803)
- _Industrial Robotics: Multivariable Control_
  (report, 2021)
  [[report]](https://doi.org/10.13140/RG.2.2.27306.13761)
  [[github]](https://github.com/sousarbarb/pdeec-st)

## Multimodal perception { #perception }

Research on localization, mapping, and perception requires robots that can carry
different sensors.
I built from scratch a multimodal perception framework on the Hangfa Discovery Q2
omnidirectional robots, integrating wheeled odometry, 2D laser scanners, 3D
LiDARs, and RGBD cameras.
This work included the 3D modeling, electronics, firmware, network architecture,
and ROS drivers.
The [documentation and designs](open-source.md#integrating-multimodal-perception-into-ground-mobile-robots)
are open-source, and INESC TEC researchers adopted the robots for control, fleet
management, pallet detection, and 2D/3D SLAM.

Publications:

- _Integrating Multimodal Perception into Ground Mobile Robots_
  (ICARSC 2025)
  [[doi]](https://doi.org/10.1109/ICARSC65809.2025.10970176)
  [[github]](https://github.com/sousarbarb/inesctec_mrdt_hangfa_discovery_q2)
  [[website]](https://sousarbarb.github.io/inesctec_mrdt_hangfa_discovery_q2/)

## Autonomous intralogistics { #intralogistics }

The [projects](projects.md) with industrial partners bring the previous topics
together in complete robotic solutions.
In these works, I collaborated with other researchers from INESC TEC and
supervised the R&D work on load detection and teleoperation.

- **Container unloading:** CARGO is a pipeline for a mobile manipulator to unload
  boxes from containers, demonstrated at a warehouse of
  [MC Sonae](https://mc.sonae.pt/).
  I deployed RicoSLAM in this use case, enabling the robot to localize itself
  inside the container
- **Pallet and metallic box detection:** contribution to a detection pipeline
  based on deep learning (YOLO) and RGBD data, enabling autonomous load handling
  in logistics and automotive use cases
- **Teleoperation over 5G:** I led the first national pilot of AMR teleoperation
  over 5G networks, in collaboration with
  [Flowbotic](https://www.flowbotic.eu/) and
  [NOS](https://www.nos.pt/en/institutional), and developed an MQTT-ROS bridge
  for the remote control of the robots
- **RFID in cargo trolleys:** a passive tag informs the robot of the
  characteristics of the trolley, including its footprint

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/8jy9SnW-3oE"
    title="PRODUTECH R3: CARGO demonstration at the MC Sonae warehouse"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=8jy9SnW-3oE">Container unloading (CARGO)</a>: demonstration at the MC Sonae warehouse</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/ChyOWcL6lZM"
    title="PRODUTECH R3 PPS 30: autonomous forklifts with 5G remote control"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=ChyOWcL6lZM">Autonomous forklifts with 5G remote control</a> for pallet
  loading and unloading</figcaption>
</figure>
</div>

Publications:

- _CARGO: A Mobile Manipulator Solution for Container Unloading_
  (ICARA 2026)
  [[doi]](https://doi.org/10.1109/ICARA69401.2026.11480416)
- _Integrated RFID System for Intralogistics Operations with Industrial Mobile Robots_
  (ICARSC 2025)
  [[doi]](https://doi.org/10.1109/ICARSC65809.2025.10970172)
- _Pallet and Pocket Detection Based on Deep Learning Techniques_
  (ROBOT 2024)
  [[doi]](https://doi.org/10.1109/ROBOT61475.2024.10797410)
- _Image and Command Transmission Over the 5G Network for Teleoperation of Mobile Robots_
  (ROBOT 2024)
  [[doi]](https://doi.org/10.1109/ROBOT61475.2024.10797434)

## Competitions and education { #competitions }

Robotic competitions are a good way of testing localization, control, and
navigation algorithms on real robots.
I was a member of the [5dpo Robotics Team](https://5dpo.github.io/) (June 2020 —
June 2026), which won the 2022 and 2023 editions of the Robot@Factory 4.0
competition, where an omnidirectional robot transports boxes in a small-scale
factory, and the 2026 edition of the Dragster competition.
The [framework](open-source.md#a-robotic-framework-for-the-robotfactory-40-competition)
developed for Robot@Factory 4.0 is open-source and received the
**Best Paper Award** at ICARSC 2024.
The robot used in Robot@Factory 4.0 was later
[adapted to laboratory classes](open-source.md#from-competition-to-classroom-a-hands-on-approach-to-robotics-learning),
covering topics such as beacon-based localization and the control of an
omnidirectional robot.
See all the results in [Awards](awards.md).

Publications:

- _From Competition to Classroom: A Hands-on Approach to Robotics Learning_
  (ICARSC 2025)
  [[doi]](https://doi.org/10.1109/ICARSC65809.2025.10970153)
  [[github]](https://github.com/5dpo/5dpo_ratf_stem_2025)
- _A Robotic Framework for the Robot@Factory 4.0 Competition_
  (ICARSC 2024, **Best Paper Award**)
  [[doi]](https://doi.org/10.1109/ICARSC61747.2024.10535935)
  [[github]](https://github.com/5dpo/5dpo_ratf_2023)

The complete list, including the authors, is available in
[Publications](publications.md).
