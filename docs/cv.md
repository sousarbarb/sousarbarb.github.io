# Curriculum Vitae

**Robotics Researcher | Autonomous Mobile Robots | Research to Industrial Deployment**

Robotics researcher with a PhD in Electrical and Computers Engineering (ECE) who
takes Simultaneous Localization and Mapping (SLAM) algorithms and navigation
stacks for Autonomous Mobile Robots (AMRs) from the research prototype stage to
the factory floor.
Creator of the [RicoSLAM](https://github.com/INESCTEC/ricoslam) framework.
Deployed SLAM algorithms and autonomous navigation stacks on-site at six
industrial companies.
Built research mobile robotic platforms and contributed to the
[IILABS 3D](https://doi.org/10.25747/VHNJ-WM80) dataset for indoor LiDAR-based
SLAM.
Author of 15+ peer-reviewed publications, one of which received a Best Paper
Award.

**[CiênciaVITAE](https://www.cienciavitae.pt/D11E-2C67-1CCE) |
[ORCiD](https://orcid.org/0000-0003-4537-5095) |
[Google Scholar](https://scholar.google.com/citations?user=Bz2FMqYAAAAJ) |
[GitHub](https://github.com/sousarbarb) |
[LinkedIn](https://www.linkedin.com/in/sousa-ricardob/)**

| Period         | Position or degree                         | Institution                  |
| -------------- | ------------------------------------------ | ---------------------------- |
| 2020 — 2026    | [Robotics Researcher](#inesctec)           | INESC TEC                    |
| 2024           | [Visiting Researcher](#sapienza)           | Sapienza Università di Roma  |
| 2020 — 2026    | [Robotics Researcher](#5dpo)               | 5dpo Robotics Team, FEUP     |
| 2021 — 2023    | [Invited Assistant](#feup)                 | FEUP, University of Porto    |
| 2021 — 2026    | [PhD in ECE](#phd)                         | FEUP, University of Porto    |
| 2015 — 2020    | [MSc in ECE](#msc)                         | FEUP, University of Porto    |

## Experience

### Robotics Researcher @ INESC TEC { #inesctec }

_(September 2020 — December 2026)_

[INESC TEC — Institute for Systems and Computer Engineering, Technology and Science](https://www.inesctec.pt/en/),
Porto, Portugal

- **Research Contract** (April 2023 — December 2026)
- **PhD Scholarship** from
  [Fundação para a Ciência e a Tecnologia (FCT)](https://www.fct.pt/en/),
  reference [2021.04591.BD](https://doi.org/10.54499/2021.04591.BD)
  (September 2021 — March 2023)
- **Graduate Research Scholarship** (September 2020 — August 2021)

Highlights:

- **RicoSLAM:** created a graph SLAM
  [framework](open-source.md#ricoslam-localization-and-mapping-in-dynamic-environments)
  for dynamic industrial environments, built around a distance map-based
  tracking front-end and the
  [srrg2_solver](https://gitlab.com/sousarbarb_srrg-software/srrg_system)
  optimization back-end.
  Ray tracing filters the dynamics both online and offline, so AMRs can perform
  SLAM in highly dynamic, noisy environments and generate cleaner maps for
  autonomous operation
- **Industrial deployment:** deployed and tuned SLAM solutions
  ([Cartographer](https://google-cartographer-ros.readthedocs.io/en/latest/),
  [GMapping](https://github.com/sousarbarb/slam_gmapping), RicoSLAM, and
  [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)) and
  INESC TEC's autonomous navigation stack at six industrial companies:
  Aumovio Advanced Antenna (formerly Continental Antenna),
  [CTT](https://www.ctt.pt/), [IDEPA](https://idepa.com/),
  [JPM Industry](https://jpm.pt/en/), [MC Sonae](https://mc.sonae.pt/), and
  [WFSCork](https://www.wfscork.com/).
  This work improved the mapping results and the localization stability of the
  AMRs in autonomous operation
- **Container unloading:** deployed RicoSLAM in a real-world use case of
  [MC Sonae](https://mc.sonae.pt/), so that the AMR could localize itself inside
  the container, which was not possible with the open-source solutions currently
  available
  ([ICARA 2026](https://doi.org/10.1109/ICARA69401.2026.11480416))
- **IILABS 3D dataset:** co-created the dataset (wheeled odometry, IMU, four 3D
  LiDARs, and millimeter-precision OptiTrack ground truth) and benchmarked 9
  state-of-the-art LiDAR odometry/SLAM algorithms
  ([IEEE Access 2025](https://doi.org/10.1109/ACCESS.2025.3643753))
- **Multimodal perception:** built the
  [framework](open-source.md#integrating-multimodal-perception-into-ground-mobile-robots)
  from scratch on the Hangfa Discovery Q2 omnidirectional robots (3D modeling,
  electronics, firmware, network architecture, multimodal sensor integration,
  and ROS drivers), which INESC TEC researchers adopted for control, fleet
  management, pallet detection, and 2D/3D SLAM
  ([ICARSC 2025](https://doi.org/10.1109/ICARSC65809.2025.10970176))
- **Teleoperation over 5G:** led the first national pilot of AMR teleoperation
  over 5G networks, in collaboration with
  [Flowbotic](https://www.flowbotic.eu/) and
  [NOS SGPS](https://www.nos.pt/en/institutional)
  ([ROBOT 2024](https://doi.org/10.1109/ROBOT61475.2024.10797434))
- **Motor control:** developed a CANopen (CiA 402) motor driver, deployed on 10+
  AMRs from INESC TEC and [JPM Industry](https://jpm.pt/en/)
- **Load detection:** contributed to a pallet and metallic box detection
  pipeline (RGBD, YOLO ONNX in C++) for autonomous load handling in logistics
  and automotive use cases
  ([ROBOT 2024](https://doi.org/10.1109/ROBOT61475.2024.10797410))
- **Gerber file parser:** built a C++ parser (recursive descent approach) for
  industrial printing-on-surfaces applications
  ([IEEE Access 2022](https://doi.org/10.1109/ACCESS.2022.3187042))
- **National projects:** contributed to four [projects](#projects) with a total
  institutional financial impact of over 5M€

_Team Leader:_ Héber Miguel Sobreira, PhD
([heber.m.sobreira@inesctec.pt](mailto:heber.m.sobreira@inesctec.pt))

### Visiting Researcher @ Sapienza Università di Roma { #sapienza }

_(February 2024 — July 2024)_

[Robots Vision and Perception (RVP)](https://rvp-group.net/) research group,
[Sapienza Università di Roma](https://www.uniroma1.it/en/), Rome, Italy

- Distance map-based point-to-point and point-to-plane registration,
  using the 1st- and 2nd-order derivatives of distance fields
- Covariance estimation for registration approaches, derived from the
  approximated Hessian matrix of the Gauss-Newton solver and from the
  Unscented Transform
- Design and evaluation of factor graph constraint formulations
  (pose and prior constraints, landmark observations, global bundle
  adjustment)
- Integration of the registration formulations into the
  [srrg2_solver](https://gitlab.com/sousarbarb_srrg-software/srrg_system)
  factor graph framework, implementing custom SE(2) pose and registration
  constraints
- Ray tracing approach to remove dynamic points from scan cloud data
  before registration

_Supervisor:_ Prof. Dr. Giorgio Grisetti
([grisetti@diag.uniroma1.it](mailto:grisetti@diag.uniroma1.it))

### Robotics Researcher @ 5dpo Robotics Team { #5dpo }

_(June 2020 — June 2026)_

[5dpo Robotics Team](https://5dpo.github.io/),
[Faculty of Engineering, University of Porto (FEUP)](https://sigarra.up.pt/feup/en/),
Porto, Portugal

- Lead developer of the
  [mobile robotics framework](open-source.md#a-robotic-framework-for-the-robotfactory-40-competition)
  for the Robot@Factory 4.0 competition, including electronics and hardware
  design, firmware, sensor fusion with an Extended Kalman Filter (EKF), and
  autonomous navigation
  ([ICARSC 2024](https://doi.org/10.1109/ICARSC61747.2024.10535935),
  **Best Paper Award**)
- Winning team of the Robot@Factory 4.0 (2022 and 2023) and Dragster (2026)
  competitions of the Portuguese Robotics Open (FNR)

### Teaching @ FEUP { #feup }

[Faculty of Engineering, University of Porto (FEUP)](https://sigarra.up.pt/feup/en/),
Porto, Portugal

- **Invited Assistant** (September 2021 — August 2023)
    - [Industrial Informatics](teaching.md#industrial-informatics)
      (MSc in ECE, 2021/22 and 2022/23), supervised by
      Prof. Dr. Mário Jorge Sousa ([msousa@fe.up.pt](mailto:msousa@fe.up.pt))
    - [Software Design](teaching.md#software-design)
      (MSc in ECE, 2021/22 and 2022/23), supervised by
      Prof. Dr. Nuno Flores ([nflores@fe.up.pt](mailto:nflores@fe.up.pt)) in
      2021/22, and by Prof. Dr. Mário Jorge Sousa and
      Prof. Dr. Armando Jorge Sousa ([asousa@fe.up.pt](mailto:asousa@fe.up.pt))
      in 2022/23
- **Trainee Assistant** (February 2021 — June 2021)
    - [Industrial Robotics](teaching.md#industrial-robotics)
      (MSc in ECE, 2020/21), introducing the topic of multivariable control
      (DOI: [10.13140/RG.2.2.27306.13761](https://doi.org/10.13140/RG.2.2.27306.13761)),
      supervised by Prof. Dr. António Paulo Moreira
      ([amoreira@fe.up.pt](mailto:amoreira@fe.up.pt))
- **Tutor** (September 2019 — November 2019)
    - [Project FEUP](teaching.md#project-feup) (BSc in ECE, 2019/20)

See more in [Teaching](teaching.md).

### Other experience { #other-experience }

- **Clarinet Teacher** (July 2017 — July 2021),
  [Escola de Música da Sociedade Filarmónica de Crestuma](https://www.facebook.com/escolademusica.sfc/),
  Porto, Portugal.
  _Supervisor:_ Joana Oliveira
  ([joanaoliveira.flauta@gmail.com](mailto:joanaoliveira.flauta@gmail.com))
- **Electrotechnical Technician Intern** (December 2014 — March 2015),
  Tecnogial, Portugal

## Education

### PhD in Electrical and Computers Engineering { #phd }

_(February 2021 — September 2026)_

[Faculty of Engineering, University of Porto (FEUP)](https://sigarra.up.pt/feup/en/),
Porto, Portugal

- _Thesis:_
  _RicoSLAM: Localization and Mapping in Dynamic Environments_
  (DOI: [10.13140/RG.2.2.14980.28806](https://doi.org/10.13140/RG.2.2.14980.28806)),
  unanimously approved on 18 September 2026
- _GPA:_ 18.40/20 (curricular courses)
- _Supervisors:_
    - Prof. Dr. António Paulo Moreira
      ([amoreira@fe.up.pt](mailto:amoreira@fe.up.pt))
    - Héber Miguel Sobreira, PhD
      ([heber.m.sobreira@inesctec.pt](mailto:heber.m.sobreira@inesctec.pt))

### MSc in Electrical and Computers Engineering { #msc }

_(September 2015 — July 2020)_

[Faculty of Engineering, University of Porto (FEUP)](https://sigarra.up.pt/feup/en/),
Porto, Portugal

- _Thesis:_
  _Odometry and Extrinsic Sensor Calibration on Mobile Robots_
  (DOI: [10.13140/RG.2.2.27052.28802](https://doi.org/10.13140/RG.2.2.27052.28802)),
  **ABB 2020 Award**
- _GPA:_ 18.29/20 (highest among the 149 students completing the ECE
  degree at FEUP in 2019/2020)
- _Supervisors:_
    - Prof. Dr. António Paulo Moreira
      ([amoreira@fe.up.pt](mailto:amoreira@fe.up.pt))
    - Marcelo R. Petry, PhD
      ([marcelo.petry@inesctec.pt](mailto:marcelo.petry@inesctec.pt))

### Scientific-Technological Course in Industrial Electronics and Automation { #colgaia }

_(September 2012 — July 2015)_

[Colégio de Gaia](https://www.colgaia.pt/), Porto, Portugal

- _GPA:_ 19.1/20
- Final technological project: an automated hydroponic system in a
  controlled-environment room

### Secondary Music Course in Clarinet { #music }

_(September 2007 — July 2015)_

[Fundação Conservatório Regional de Gaia](https://conservatoriodegaia.org/),
Porto, Portugal

- _GPA:_ 16/20
- _Supervisors:_
  [Tiago Abrantes](https://www.meloteca.com/portfolio-item/tiago-abrantes/)
  (7th and 8th year),
  [Daniel Monteiro](https://www.meloteca.com/portfolio-item/daniel-monteiro/)
  (5th and 6th year),
  Manuel Moura (4th year),
  [João Moreira](https://www.meloteca.com/portfolio-item/joao-moreira-clarinete/)
  (3rd year), and
  [Nuno Pinto](https://www.meloteca.com/portfolio-item/nuno-pinto/)
  (1st and 2nd year)

## Skills

- **Programming:** C++ (C++17), Python, MATLAB / Octave, SQL
- **Robotics & Middleware:** ROS 1 & ROS 2, Gazebo,
  srrg2_solver (factor graph SLAM)
- **Libraries:** Eigen, OpenCV, PCL, Boost (Boost.Asio), kacanopen
- **Methods:** Factor graph SLAM, EKF / UKF, point cloud registration
  (ICP, distance maps), sensor and odometry calibration
- **Tooling:** Git, GitHub Actions (CI/CD), CMake, GoogleTest, Docker,
  Bash, Linux
- **Typesetting:** LaTeX, Typst
- **Languages:** Portuguese (native), English (fluent, C1)

## Projects

- [**GreenAuto: Green innovation for the Automotive Industry**](projects.md#greenauto-green-innovation-for-the-automotive-industry)
  (April 2023 — June 2026)
    - _Topics:_ long-term localization and mapping, automatic calibration of
      sensory systems, detection of pallets and metallic boxes, multi-robot
      coordination
    - _ID:_
      [02/C05-i01.01/2022.PC644867037-00000013](https://transparencia.gov.pt/en/fundos-europeus/prr/beneficiarios-projetos/projeto/02/C05-i01.01/2022.PC644867037-00000013/)
- [**PRODUTECH R3: Production Technologies Cluster Mobilising Agenda for Reindustrialisation**](projects.md#produtech-r3-recovery-resilience-reindustrialisation-production-technologies-cluster-mobilising-agenda-for-reindustrialisation)
  (April 2023 — June 2026)
    - _Topics:_ CANopen motor driver, remote control of AMRs and autonomous
      forklifts, automatic pallet detection, container unloading
    - _ID:_
      [01/C05-i11/2024.PC645808870-00000067](https://transparencia.gov.pt/en/fundos-europeus/prr/beneficiarios-projetos/projeto/01/C05-i11/2024.PC645808870-00000067/)
- [**5G & Digital Transformation Test Bed**](projects.md#5g-digital-transformation-test-bed)
  (October 2023 — June 2024)
    - _Topics:_ remote control of mobile robots over 5G networks
    - _ID:_
      [03/C16-i02/2022.PC651590110-00000107](https://transparencia.gov.pt/en/fundos-europeus/prr/beneficiarios-projetos/projeto/03/C16-i02/2022.PC651590110-00000107/)
- [**VINCI 7D Functional Print**](projects.md#vinci-7d-functional-print)
  (September 2020 — August 2021)
    - _Topics:_ Gerber file parsers, 2D-3D projection of electronic circuits and
      decorations
    - _ID:_
      [NORTE-01-0247-FEDER-045102](https://transparencia.gov.pt/en/fundos-europeus/pt2020/beneficiarios-projetos/projeto/NORTE-01-0247-FEDER-045102/)

See more in [Projects](projects.md).

## Selected publications { #publications }

5 journal articles and 12 conference papers in total, including 1 to appear.

**Sousa, R.B.**, Grisetti, G., Sobreira, H.M., Silva, C.A., & Moreira, A.P.
(2026).
_Unsigned Distance Maps on 2D Point Cloud Registration_.
In: 2026 9th Iberian Robotics Conference (ROBOT). Barcelona, Spain (to appear).
[[github]](https://github.com/INESCTEC/ricoslam)
[[preprint]](https://doi.org/10.48550/arXiv.2609.25932)

Lopes, M.S., Cordeiro, A., **Sousa, R.B.**, Beça, J.A., Costa, P.G.,
Souza, J.P., & Silva, M.F. (2026).
_CARGO: A Mobile Manipulator Solution for Container Unloading_.
In: 2026 12th International Conference on Automation, Robotics and Applications
(ICARA), pp. 274-279. Istanbul, Türkiye.
[[doi]](https://doi.org/10.1109/ICARA69401.2026.11480416)

Ribeiro, J.D., **Sousa, R.B.**, Martins, J.G., Aguiar, A.S.,
Santos, F.N., & Sobreira, H.M. (2025).
_Indoor Benchmark of 3D LiDAR SLAM at iilab - Industry and Innovation Laboratory_.
IEEE Access, **13**:212421-212442.
[[doi]](https://doi.org/10.1109/ACCESS.2025.3643753)
[[dataset]](https://doi.org/10.25747/VHNJ-WM80)

**Sousa, R.B.**, Sobreira, H.M., Martins, J.G., Costa, P.G., Silva, M.F., &
Moreira, A.P. (2025).
_Integrating Multimodal Perception into Ground Mobile Robots_.
In: 2025 IEEE International Conference on Autonomous Robot Systems and
Competitions (ICARSC), pp. 104-111. Madeira, Portugal.
[[doi]](https://doi.org/10.1109/ICARSC65809.2025.10970176)
[[github]](https://github.com/sousarbarb/inesctec_mrdt_hangfa_discovery_q2)

**Sousa, R.B.**, Rocha, C.D., Martins, J.G., Costa, J.P., Padrão, J.T.,
Sarmento, J.M., Carvalho, J.P., Lopes, M.S., Costa, P.G., & Moreira, A.P.
(2024).
_A Robotic Framework for the Robot@Factory 4.0 Competition_.
In: 2024 IEEE International Conference on Autonomous Robot Systems and
Competitions (ICARSC), pp. 66-73. Paredes de Coura, Portugal.
**Best Paper Award**.
[[doi]](https://doi.org/10.1109/ICARSC61747.2024.10535935)
[[github]](https://github.com/5dpo/5dpo_ratf_2023)

**Sousa, R.B.**, Sobreira, H.M., & Moreira, A.P. (2023).
_A systematic literature review on long-term localization and mapping for_
_mobile robots_.
Journal of Field Robotics, **40**(5):1245-1322.
[[doi]](https://doi.org/10.1002/rob.22170)
[[github]](https://github.com/sousarbarb/slr-ltlm-mr)

**Sousa, R.B.**, Petry, M.R., Costa, P.G., & Moreira, A.P. (2022).
_OptiOdom: a Generic Approach for Odometry Calibration of Wheeled Mobile Robots_.
Journal of Intelligent & Robotic Systems, **105**(2):39.
[[doi]](https://doi.org/10.1007/s10846-022-01630-3)
[[github]](https://github.com/sousarbarb/optiodom)

**Sousa, R.B.**, Rocha, C.D., Mendonça, H.S., Moreira, A.P., & Silva, M.F.
(2022).
_Gerber File Parsing for Conversion to Bitmap Image - The VINCI7D Case Study_.
IEEE Access, **10**:69659-69679.
[[doi]](https://doi.org/10.1109/ACCESS.2022.3187042)
[[github]](https://github.com/sousarbarb/V7DParser)

See more in [Publications](publications.md).

## Awards

- **2026:** 1st place with the Best Track Time award at the Dragster competition
  of the RoboCup Portugal Open (FNR)
- **2025:** 3rd place with the Best Robot (technical-scientific solution) and
  Cheetah (best average time) awards at the Dragster competition of the
  Portuguese Robotics Open (FNR)
- **2024:** Best Paper Award at the IEEE International Conference on Autonomous
  Robot Systems and Competitions (ICARSC) for the work
  _A Robotic Framework for the Robot@Factory 4.0 Competition_
- **2024:** Best Presenter Award in the session _Model-based System Design,_
  _Parameter Optimization, and Data Measurement_ at the 10th International
  Conference on Automation, Robotics and Applications (ICARA)
- **2023:** 1st and 2nd places at the Robot@Factory 4.0 competition of the
  Portuguese Robotics Open (FNR)
- **2022:** 1st place at the Robot@Factory 4.0 competition of the
  Portuguese Robotics Open (FNR)
- **2021:** ABB 2020 Award for the MSc thesis with the highest grade in
  Renewable Energies, Industrial Automation, or Robotics
- **2019:** Merit Scholarship for the academic year 2016/2017 (top 12 out of
  6000), Direção-Geral do Ensino Superior (DGES)

See more in [Awards](awards.md).

## Academic activities { #activities }

- **Oral presentations:** ICARSC 2025 (Madeira, Portugal), ICARA 2024 (Athens,
  Greece), ICARSC 2021, CONTROLO 2020, and ICARSC 2020 (the last three remote)
- **Supervision:** co-supervision of BSc students and research initiation
  fellows at INESC TEC, on topics such as localization and mapping, control of
  omnidirectional robots, load detection, and teleoperation over 5G
- **Exhibition:** exhibitor through INESC TEC at the 2024 IEEE/RSJ International
  Conference on Intelligent Robots and Systems (IROS), Abu Dhabi, United Arab
  Emirates
