# Open-Source

## RicoSLAM: Localization and Mapping in Dynamic Environments

RicoSLAM is a 2D Simultaneous Localization and Mapping (SLAM) framework for
dynamic industrial environments, using 2D laser scanner data and, optionally,
wheeled odometry. The front-end tracker registers the laser scans on precomputed
unsigned distance maps, replacing the nearest-neighbor search of the Iterative
Closest Point (ICP) with up to O(1) lookups. The back-end is a factor graph
built on top of the srrg2\_solver library, including loop closure detection and
a relocalization policy that bounds the growth of the graph. As for the
environment dynamics, RicoSLAM uses ray tracing both online, to update the local
map of each keyframe, and offline, to remove dynamic observations from the 2D
occupancy grid map. In the experiments performed on the
[IILABS 3D](https://doi.org/10.25747/VHNJ-WM80) dataset, RicoSLAM obtained the
lowest absolute trajectory error across the four planar sequences considered,
compared to GMapping and SLAM Toolbox. The framework was developed in the scope
of my PhD Thesis and has been deployed on-site across six industrial companies.

RicoSLAM depends on srrg\_system, a stable version of the
[SRRG Software](https://gitlab.com/srrg-software) that I made compatible with
both ROS 1 and ROS 2. This repository gathers the forks of the packages
srrg\_cmake\_modules, srrg2\_core, srrg2\_qgl\_viewport, and srrg2\_solver.

Links:

- _GitHub:_ [INESCTEC/ricoslam](https://github.com/INESCTEC/ricoslam)
- _GitLab (SRRG Software):_
  [sousarbarb\_srrg-software/srrg\_system](https://gitlab.com/sousarbarb_srrg-software/srrg_system)
- _PhD Thesis:_
  [10.13140/RG.2.2.14980.28806](https://doi.org/10.13140/RG.2.2.14980.28806)
  ([sousarbarb/phd-thesis](https://github.com/sousarbarb/phd-thesis))
- _Preprint:_
  [10.48550/arXiv.2609.25932](https://doi.org/10.48550/arXiv.2609.25932)

Citation:

> **Sousa, R.B.** (2026).
> _RicoSLAM: Localization and Mapping in Dynamic Environments_.
> Ph.D. Thesis in
> Electrical and Computers Engineering (ECE) at the
> Faculty of Engineering, University of Porto (FEUP).
> DOI: [10.13140/RG.2.2.14980.28806](https://doi.org/10.13140/RG.2.2.14980.28806)

> **Sousa, R.B.**, Grisetti, G., Sobreira, H.M., Silva, C.A., & Moreira, A.P.
> (2026).
> _Unsigned Distance Maps on 2D Point Cloud Registration_.
> In: 2026 9th Iberian Robotics Conference (ROBOT). Barcelona, Spain (to appear).
> DOI: [10.48550/arXiv.2609.25932](https://doi.org/10.48550/arXiv.2609.25932)

## Online and Offline GMapping Nodes for ROS 1

This repository is a fork of the ROS 1 wrapper for GMapping, a 2D SLAM algorithm
based on a Rao-Blackwellized particle filter. The fork adds two nodes based on
tf2, keeping the original ones unchanged. The online node has the same role as
the original node for live SLAM. The offline node reads one or more bag files
directly and processes them as fast as possible without dropping messages. It
also saves the estimated robot trajectory in the TUM format and allows setting a
fixed random seed for repeatable runs. I developed the offline node to evaluate
the trajectory accuracy of GMapping at the laser scan rate in the scope of my
PhD Thesis, enabling a fair comparison with RicoSLAM.

Links:

- _GitHub:_
  [sousarbarb/slam\_gmapping](https://github.com/sousarbarb/slam_gmapping)
- _Original repository:_
  [ros-perception/slam\_gmapping](https://github.com/ros-perception/slam_gmapping)

## Integrating Multimodal Perception into Ground Mobile Robots

Multimodal perception improves the robustness and adaptability of autonomous
mobile robots by integrating different types of sensors. However, current mobile
platforms often focus on specific sensor configurations, which may limit their
extension by the user. This work presents a methodology to integrate multimodal
perception into a ground mobile platform, incorporating wheel odometry, 2D laser
scanners, 3D Light Detection and Ranging (LiDAR), and RGBD cameras. The
repository contains the documentation, designs, and source code of the
modifications made to the
[Hangfa Discovery Q2](https://www.hangfa-europe.com/en/omni-robot/discovery)
omnidirectional platform, including the electronics, firmware, mechanical
mounting of the sensors, and ROS packages compatible with ROS 1 and ROS 2. The
experiments demonstrated the use of the revised platform in 2D and 3D
localisation and mapping and in pallet pocket estimation.

Links:

- _GitHub:_
  [sousarbarb/inesctec\_mrdt\_hangfa\_discovery\_q2](https://github.com/sousarbarb/inesctec_mrdt_hangfa_discovery_q2)
- _Website:_
  [sousarbarb.github.io/inesctec\_mrdt\_hangfa\_discovery\_q2](https://sousarbarb.github.io/inesctec_mrdt_hangfa_discovery_q2/)
- _DOI:_ [10.1109/ICARSC65809.2025.10970176](https://doi.org/10.1109/ICARSC65809.2025.10970176)
- _Preprint:_
  [10.13140/RG.2.2.29381.15845/1](https://doi.org/10.13140/RG.2.2.29381.15845/1)

Citation:

> **Sousa, R.B.**, Sobreira, H.M., Martins, J.G., Costa, P.G., Silva, M.F., &
> Moreira, A.P. (2025).
> _Integrating Multimodal Perception into Ground Mobile Robots_.
> In: 2025 IEEE International Conference on Autonomous Robot Systems and
> Competitions (ICARSC), pp. 104-111. Madeira, Portugal.
> DOI: [10.1109/ICARSC65809.2025.10970176](https://doi.org/10.1109/ICARSC65809.2025.10970176)

## From Competition to Classroom: A Hands-on Approach to Robotics Learning

University-level robotics courses often emphasise theoretical learning, which
can decrease the engagement and motivation of the students. This work adapts the
mobile robot developed by the [5dpo Robotics Team](https://5dpo.github.io/) for
the Robot@Factory 4.0 competition to be used in laboratory classes, bridging the
gap between simulation and real-world robot operation. The repository contains
the laboratory guides, covering topics such as beacon-based localisation and the
control of an omnidirectional robot, and the ROS 1 packages to run the robot in
simulation and on the real platform. Student surveys indicated an increase in
engagement and interest in robotics, while the feedback from the teachers
confirmed that the platform improves the confidence of the students and their
understanding of robotics.

Links:

- _GitHub:_
  [5dpo/5dpo\_ratf\_stem\_2025](https://github.com/5dpo/5dpo_ratf_stem_2025)
- _DOI:_ [10.1109/ICARSC65809.2025.10970153](https://doi.org/10.1109/ICARSC65809.2025.10970153)
- _Preprint:_
  [10.13140/RG.2.2.33785.17769](https://doi.org/10.13140/RG.2.2.33785.17769)

Citation:

> Lopes, M.S., Ribeiro, J.D., Moreira, A.P., Rocha, C.D., Martins, J.G.,
> Sarmento, J.M., Carvalho, J.P., Costa, P.G., & **Sousa, R.B.** (2025).
> _From Competition to Classroom: A Hands-on Approach to Robotics Learning_.
> In: 2025 IEEE International Conference on Autonomous Robot Systems and
> Competitions (ICARSC), pp. 170-176. Madeira, Portugal.
> DOI: [10.1109/ICARSC65809.2025.10970153](https://doi.org/10.1109/ICARSC65809.2025.10970153)

## ROS 1 and ROS 2 Wrapper for the Stage Simulator

This repository is a fork of the ROS wrapper for Stage, a mobile robot
simulator. The fork adds native compatibility with ROS 2 while maintaining the
support for ROS 1, with automated builds configured for ROS 1 Noetic and for
ROS 2 Foxy, Humble, Jazzy, and Rolling. It also makes the coordinate frames
compatible with tf2 and allows choosing between the odometry model and the
ground-truth pose for the odometry data. Other additions include the option of
publishing the ground-truth pose as a tf2 transform, models of the Hokuyo
UST-10LX and UTM-30LX 2D laser scanners, and launch files for both ROS versions.

Links:

- _GitHub:_ [sousarbarb/stage\_ros](https://github.com/sousarbarb/stage_ros)
- _GitHub (Stage):_ [sousarbarb/Stage](https://github.com/sousarbarb/Stage)
- _Original repository:_
  [ros-simulation/stage\_ros](https://github.com/ros-simulation/stage_ros)

## A Robotic Framework for the Robot@Factory 4.0 Competition

Robotic competitions stand as platforms to propel the forefront of robotics
research while nurturing STEM education, serving as hubs of both applied
research and scientific innovation. In Portugal, the
[Portuguese Robotics Open (FNR)](https://www.festivalnacionalrobotica.pt/) is an
event with several robotic competitions, including the Robot@Factory 4.0
competition. This competition presents an example of deploying autonomous robots
on a factory shop floor. Thus, this framework intended for the Robot@Factory 4.0
competition is modular and open-access, enabling future participants to use and
improve it in future editions. This work is the culmination of all the knowledge
acquired by the [5dpo Robotics Team](https://5dpo.github.io/) by winning the
2022 and 2023 editions of the competition.

Links:

- _GitHub:_ [5dpo/5dpo\_ratf\_2023](https://github.com/5dpo/5dpo_ratf_2023)
- _DOI:_ [10.1109/ICARSC61747.2024.10535935](https://doi.org/10.1109/ICARSC61747.2024.10535935)
- _Preprint:_
  [10.13140/RG.2.2.29701.77283](https://doi.org/10.13140/RG.2.2.29701.77283)

Citation:

> **Sousa, R.B.**, Rocha, C.D., Martins, J.G., Costa, J.P., Padrão, J.T.,
> Sarmento, J.M., Carvalho, J.P., Lopes, M.S., Costa, P.G., & Moreira, A.P.
> (2024).
> _A Robotic Framework for the Robot@Factory 4.0 Competition_.
> In: 2024 IEEE International Conference on Autonomous Robot Systems and
> Competitions (ICARSC), pp. 66-73. Paredes de Coura, Portugal.
> DOI: [10.1109/ICARSC61747.2024.10535935](https://doi.org/10.1109/ICARSC61747.2024.10535935)

## Robot Pose Estimation Based on Wheeled Odometry

This ROS package estimates the pose of a mobile robot through dead reckoning,
using only odometry data. The current version supports wheeled odometry for
differential drive robots and for three- and four-wheeled omnidirectional
robots. The package also computes the inverse kinematics, converting velocity
commands into the angular speed references of the wheels. These references can
be limited to a maximum speed, scaling the velocities of the robot accordingly.
The package is compatible with both ROS 1 and ROS 2, and it is also part of the
framework developed by the [5dpo Robotics Team](https://5dpo.github.io/) for the
Robot@Factory 4.0 competition.

Links:

- _GitHub:_
  [5dpo/5dpo\_localization\_odom](https://github.com/5dpo/5dpo_localization_odom)

## Line Fitting-Based Corner-Like Detector for 2D Laser Scanners Data

The extraction of geometric information from the environment may be of interest
to localisation and mapping algorithms. This feature extraction algorithm is
intended to detect corner-like points in the 2D laser scan. The proposed
methodology defines arrival and departure neighbourhoods around each scan point
and performs local line fitting evaluated in multiple distance-based scales.
Then, a set of indicators based on line fitting error, the angle between arrival
and departure lines, and consecutive observation of the same keypoint across
different scales determine the existence of a corner-like feature. The
experiments evaluated the corner-like features regarding their relative position
and observability, achieving standard deviations on the relative position lower
than the sensor noise and visibility ratios higher than 75% with very low false
positives rates.

Links:

- _GitLab:_
  [mrdt/open-source/inesctec\_mrdt\_line\_fit\_based\_corner\_detector\_2d\_laser](https://gitlab.inesctec.pt/mrdt/open-source/inesctec_mrdt_line_fit_based_corner_detector_2d_laser)
- _DOI:_
  [10.1109/ICARA60736.2024.10553006](https://doi.org/10.1109/ICARA60736.2024.10553006)
- _Preprint:_
  [10.13140/RG.2.2.11269.32480](https://doi.org/10.13140/RG.2.2.11269.32480)

Citation:

> **Sousa, R.B.**, Sobreira, H.M., Silva, M.F., & Moreira, A.P. (2024).
> _Line Fitting-Based Corner-Like Detector for 2D Laser Scanners Data_.
> In: 2024 10th International Conference on Automation, Robotics and Applications
> (ICARA), pp. 210-216. Athens, Greece.
> DOI: [10.1109/ICARA60736.2024.10553006](https://doi.org/10.1109/ICARA60736.2024.10553006)

## A Systematic Literature Review on Long-Term Localization and Mapping for Mobile Robots

Long-term operation of robots creates new challenges to Simultaneous
Localization and Mapping (SLAM) algorithms, which should adapt to recent changes
in the environment while preserving older states, without the map growing
indefinitely. This work presents a systematic literature review on long-term
localization and mapping following the Preferred Reporting Items for Systematic
reviews and Meta-Analysis (PRISMA) guidelines. From the 2160 records initially
identified, the review analyzes 142 works covering appearance invariance,
modeling the environment dynamics, map size management, multi-session, and
computational topics. The repository contains all the documentation, data, and
scripts used in each phase of the review process, from the identification of the
records to the data extraction, so that future studies can update the review.

Links:

- _GitHub:_ [sousarbarb/slr-ltlm-mr](https://github.com/sousarbarb/slr-ltlm-mr)
- _DOI:_ [10.1002/rob.22170](https://doi.org/10.1002/rob.22170)
- _Preprint:_
  [10.22541/au.166739295.55264285/v1](https://doi.org/10.22541/au.166739295.55264285/v1)

Citation:

> **Sousa, R.B.**, Sobreira, H.M., & Moreira, A.P. (2023).
> _A systematic literature review on long-term localization and mapping for_
> _mobile robots_.
> Journal of Field Robotics, **40**(5):1245-1322.
> DOI: [10.1002/rob.22170](https://doi.org/10.1002/rob.22170)

## OptiOdom: A Generic Approach for Odometry Calibration of Wheeled Mobile Robots

Odometry calibration adjusts the kinematic parameters or directly the robot's
model to improve the wheeled odometry accuracy. The OptiOdom calibration
algorithm, generalises the odometry calibration problem. It is developed an
optimisation-based approach that uses the improved Resilient Propagation without
weight-backtracking (iRprop-) for estimating the kinematic parameters using only
the position data of the robot. Even though a calibration path is suggested to
be used in the calibration procedure, the OptiOdom method is not path-specific.
In the experiments performed, the OptiOdom was tested using four different
robots on a square, arbitrary, and suggested calibration paths. The OptiTrack
motion capture system was used as a ground-truth. Overall, the use of OptiOdom
led to improvements in the odometry accuracy (in terms of maximum distance and
absolute orientation errors over the path) over the existent literature while
being a generalised approach to the odometry calibration problem. The OptiOdom
and the methods from the literature implemented in the article are available in
GitHub as an open-source repository.

Links:

- _GitHub:_
  [sousarbarb/optiodom](https://github.com/sousarbarb/optiodom)
- _DOI:_
  [10.1007/s10846-022-01630-3](https://doi.org/10.1007/s10846-022-01630-3)
- _Preprint:_
  [10.13140/RG.2.2.22803.35364](https://doi.org/10.13140/RG.2.2.22803.35364)

Citation:

> **Sousa, R.B.**, Petry, M.R., Costa, P.G., & Moreira, A.P. (2022).
> _OptiOdom: a Generic Approach for Odometry Calibration of Wheeled Mobile Robots_.
> Journal of Intelligent & Robotic Systems, **105**(2):39.
> DOI: [10.1007/s10846-022-01630-3](https://doi.org/10.1007/s10846-022-01630-3)
