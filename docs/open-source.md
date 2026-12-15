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
- _YouTube playlist:_
  [PhD Thesis: RicoSLAM](https://www.youtube.com/playlist?list=PLvp8fJUEPxYR6GQ2JIyaQezfa_YsO3M4T)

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

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/sw57J_BvavM"
    title="SLAM with RicoSLAM on the IILABS 3D nav-a-diff sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=sw57J_BvavM">SLAM on the IILABS 3D nav-a-diff sequence</a> with relocalization</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/XY-qssmrW5Y"
    title="SLAM with RicoSLAM on the IILABS 3D nav-a-omni sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=XY-qssmrW5Y">SLAM on the IILABS 3D nav-a-omni sequence</a> with relocalization</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/9MO4jHxiwLw"
    title="SLAM with RicoSLAM on the IILABS 3D loop sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=9MO4jHxiwLw">SLAM on the IILABS 3D loop sequence</a> with relocalization</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/xDo-xlpguTg"
    title="SLAM with RicoSLAM on the IILABS 3D slippage sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=xDo-xlpguTg">SLAM on the IILABS 3D slippage sequence</a> with relocalization</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/lP-wYbCiyWk"
    title="Dynamics removal with RicoSLAM on the IILABS 3D data"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=lP-wYbCiyWk">Dynamics removal on the IILABS 3D data</a> with different
  configurations of RicoSLAM</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/fdY6bE3Vyt8"
    title="SLAM with RicoSLAM on the Flowbotic data (24 October 2025)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=fdY6bE3Vyt8">SLAM on the Flowbotic data (24 October 2025)</a> with
  online dynamics removal</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/EPf01lgXyIQ"
    title="SLAM with RicoSLAM on the Flowbotic data (27 October 2025)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=EPf01lgXyIQ">SLAM on the Flowbotic data (27 October 2025)</a> with
  online dynamics removal</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/lL-fXY0ga6o"
    title="SLAM with RicoSLAM on the Flowbotic data (28 October 2025)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=lL-fXY0ga6o">SLAM on the Flowbotic data (28 October 2025)</a> with
  online dynamics removal</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/8hL7B-FI4G8"
    title="SLAM with RicoSLAM on the KUKA data"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=8hL7B-FI4G8">SLAM on the KUKA data</a> with RicoSLAM</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/H_QbceeODJI"
    title="Dynamics removal with RicoSLAM on the KUKA data"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=H_QbceeODJI">Dynamics removal on the KUKA data</a> with RicoSLAM</figcaption>
</figure>
</div>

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

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/DFoTsI_hcT0"
    title="SLAM with GMapping on the IILABS 3D nav-a-diff sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=DFoTsI_hcT0">SLAM on the IILABS 3D nav-a-diff sequence</a> with GMapping</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/dVHQhiZS2YA"
    title="SLAM with GMapping on the IILABS 3D nav-a-omni sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=dVHQhiZS2YA">SLAM on the IILABS 3D nav-a-omni sequence</a> with GMapping</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/s1Ur4qiwUps"
    title="SLAM with GMapping on the IILABS 3D loop sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=s1Ur4qiwUps">SLAM on the IILABS 3D loop sequence</a> with GMapping</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/CDPnp_aTn5A"
    title="SLAM with GMapping on the IILABS 3D slippage sequence"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=CDPnp_aTn5A">SLAM on the IILABS 3D slippage sequence</a> with GMapping</figcaption>
</figure>
</div>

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
- _YouTube playlist:_
  [Integrating Multimodal Perception into Ground Mobile Robots](https://www.youtube.com/playlist?list=PLvp8fJUEPxYSkKsOrCN5FzjuhhSfVgSuR)

Citation:

> **Sousa, R.B.**, Sobreira, H.M., Martins, J.G., Costa, P.G., Silva, M.F., &
> Moreira, A.P. (2025).
> _Integrating Multimodal Perception into Ground Mobile Robots_.
> In: 2025 IEEE International Conference on Autonomous Robot Systems and
> Competitions (ICARSC), pp. 104-111. Madeira, Portugal.
> DOI: [10.1109/ICARSC65809.2025.10970176](https://doi.org/10.1109/ICARSC65809.2025.10970176)

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/WVrReQ25QqM"
    title="Revised Hangfa Discovery Q2: online 2D SLAM with SLAM Toolbox"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=WVrReQ25QqM">2D SLAM with SLAM Toolbox</a> using the Hokuyo UST-10LX
  2D laser scanner</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/-2JkbiUvdYg"
    title="Revised Hangfa Discovery Q2: online 3D SLAM with VineSLAM (Livox Mid-360)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=-2JkbiUvdYg">3D SLAM with VineSLAM</a> using the Livox Mid-360
  3D LiDAR</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/f_6HYKMqyvc"
    title="Revised Hangfa Discovery Q2: online 3D SLAM with VineSLAM (RoboSense RS-HELIOS-5515)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=f_6HYKMqyvc">3D SLAM with VineSLAM</a> using the RoboSense
  RS-HELIOS-5515 3D LiDAR</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/TV9T50mZklc"
    title="Revised Hangfa Discovery Q2: 2D localisation and RGBD data (RealSense L515)"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=TV9T50mZklc">2D localisation and RGBD data</a> from the Intel RealSense
  L515 camera</figcaption>
</figure>
</div>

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

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/_yuxjVfWXok"
    title="Graph SLAM with relocalization using the Stage simulator"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=_yuxjVfWXok">Graph SLAM with relocalization</a>, with the robot and the
  2D laser scanner simulated in Stage</figcaption>
</figure>
</div>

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
- _YouTube playlists:_
  [Robot@Factory 2023](https://www.youtube.com/playlist?list=PLvp8fJUEPxYT8sAByXptjetaSgl28VxxH),
  [Robot@Factory 2022](https://www.youtube.com/playlist?list=PLvp8fJUEPxYR13wTYem5suJp8_--02_mJ)

Citation:

> **Sousa, R.B.**, Rocha, C.D., Martins, J.G., Costa, J.P., Padrão, J.T.,
> Sarmento, J.M., Carvalho, J.P., Lopes, M.S., Costa, P.G., & Moreira, A.P.
> (2024).
> _A Robotic Framework for the Robot@Factory 4.0 Competition_.
> In: 2024 IEEE International Conference on Autonomous Robot Systems and
> Competitions (ICARSC), pp. 66-73. Paredes de Coura, Portugal.
> DOI: [10.1109/ICARSC61747.2024.10535935](https://doi.org/10.1109/ICARSC61747.2024.10535935)

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/l_40_cLnHjA"
    title="5dpo at Robot@Factory 4.0 2023: Stage 1"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=l_40_cLnHjA">Stage 1 of the 2023 edition</a>: boxes carried directly to
  the output warehouse</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/a-uQZHJO_Nc"
    title="5dpo at Robot@Factory 4.0 2023: Stage 2"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=a-uQZHJO_Nc">Stage 2 of the 2023 edition</a>: two of the boxes processed
  by machine B</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/aGCZyLkpOL8"
    title="5dpo at Robot@Factory 4.0 2023: Stage 3"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=aGCZyLkpOL8">Stage 3 of the 2023 edition</a>: boxes processed by machines
  A and B</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/n43WYKxIqsw"
    title="5dpo at Robot@Factory 4.0 2022: Round 1"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=n43WYKxIqsw">Round 1 of the 2022 edition</a>: boxes carried directly to
  the output warehouse</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/MOmQtHFp82c"
    title="5dpo at Robot@Factory 4.0 2022: Round 2"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=MOmQtHFp82c">Round 2 of the 2022 edition</a>: two of the boxes processed
  by machine A or B</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/vSFL1KaYRLA"
    title="5dpo at Robot@Factory 4.0 2022: Round 3"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=vSFL1KaYRLA">Round 3 of the 2022 edition</a>: boxes processed by machines
  A and B</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/VArIFxVrD18"
    title="5dpo at Robot@Factory 4.0 2023: Extended Kalman Filter with a 2D laser scanner and wheeled odometry"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=VArIFxVrD18">Extended Kalman Filter (EKF)</a> with a 2D laser scanner
  and wheeled odometry</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/9FkX7WDq794"
    title="5dpo at Robot@Factory 4.0 2022: task generator interface"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=9FkX7WDq794">Task generator interface</a> of the 2022 edition, showing
  the boxes in the warehouses and machines</figcaption>
</figure>
</div>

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
- _YouTube playlist:_
  [Line Fitting-Based Corner-Like Detector for 2D Laser Scanners Data](https://www.youtube.com/playlist?list=PLvp8fJUEPxYQjsuJAeiBVLEKuBU4Otu7e)

Citation:

> **Sousa, R.B.**, Sobreira, H.M., Silva, M.F., & Moreira, A.P. (2024).
> _Line Fitting-Based Corner-Like Detector for 2D Laser Scanners Data_.
> In: 2024 10th International Conference on Automation, Robotics and Applications
> (ICARA), pp. 210-216. Athens, Greece.
> DOI: [10.1109/ICARA60736.2024.10553006](https://doi.org/10.1109/ICARA60736.2024.10553006)

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/desB9LX4hck"
    title="Line fitting-based corner-like detector: feature extraction results"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=desB9LX4hck">Feature extraction results</a> of the corner-like detector</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/7wEFrGKgg7E"
    title="Line fitting-based corner-like detector: grid-based SLAM experiment"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=7wEFrGKgg7E">Grid-based SLAM experiment</a> with GMapping, using only
  the corner-like features and wheeled odometry</figcaption>
</figure>
</div>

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
- _YouTube playlist:_
  [OptiOdom](https://www.youtube.com/playlist?list=PLvp8fJUEPxYTynUkIx7ltScg7alYVlSM3)

Citation:

> **Sousa, R.B.**, Petry, M.R., Costa, P.G., & Moreira, A.P. (2022).
> _OptiOdom: a Generic Approach for Odometry Calibration of Wheeled Mobile Robots_.
> Journal of Intelligent & Robotic Systems, **105**(2):39.
> DOI: [10.1007/s10846-022-01630-3](https://doi.org/10.1007/s10846-022-01630-3)

Videos:

<div class="videos">
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/vQiXODcl8AM"
    title="OptiOdom: circular calibration path for differential and tricycle robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=vQiXODcl8AM">Circular calibration path</a> for differential and tricycle robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/CvF51IZsQmI"
    title="OptiOdom: circular calibration path for omnidirectional robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=CvF51IZsQmI">Circular calibration path</a> for omnidirectional robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/46TuJRBOhmg"
    title="OptiOdom: square calibration path for differential and tricycle robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=46TuJRBOhmg">Square calibration path</a> for differential and tricycle robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/nd9dXBhOpag"
    title="OptiOdom: square calibration path for omnidirectional robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=nd9dXBhOpag">Square calibration path</a> for omnidirectional robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/0lgjnxHiaRY"
    title="OptiOdom: arbitrary calibration path for differential and tricycle robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=0lgjnxHiaRY">Arbitrary calibration path</a> for differential and tricycle robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/syLmiqRihNc"
    title="OptiOdom: arbitrary calibration path for omnidirectional robots"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=syLmiqRihNc">Arbitrary calibration path</a> for omnidirectional robots</figcaption>
</figure>
<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/7pCSBVoqyEs"
    title="OptiOdom: calibration of the OptiTrack motion capture system"
    loading="lazy"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowfullscreen></iframe>
  <figcaption><a href="https://www.youtube.com/watch?v=7pCSBVoqyEs">Calibration of the OptiTrack motion capture system</a>,
  used as ground-truth</figcaption>
</figure>
</div>
