# Teaching

| Semester              | Course                                              | Role              | Supervisor                                                 |
| --------------------- | --------------------------------------------------- | ----------------- | ---------------------------------------------------------- |
| 2022/23, 2nd semester | [Industrial Informatics](#industrial-informatics)   | Invited Assistant | Prof. Dr. Mário Jorge Sousa                                |
| 2022/23, 1st semester | [Software Design](#software-design)                 | Invited Assistant | Prof. Dr. Mário Jorge Sousa, Prof. Dr. Armando Jorge Sousa |
| 2021/22, 2nd semester | [Industrial Informatics](#industrial-informatics)   | Invited Assistant | Prof. Dr. Mário Jorge Sousa                                |
| 2021/22, 1st semester | [Software Design](#software-design)                 | Invited Assistant | Prof. Dr. Nuno Flores                                      |
| 2020/21, 2nd semester | [Industrial Robotics](#industrial-robotics)         | Trainee Assistant | Prof. Dr. António Paulo Moreira                            |
| 2019/20, 1st semester | [Project FEUP](#project-feup)                       | Tutor             | —                                                          |

## Industrial Informatics (MSc in ECE @ FEUP) { #industrial-informatics }

_(March 2022 — August 2022, February 2023 — August 2023)_

This course (M.EEC009, 6 ECTS) taught students to analyse, design, implement,
and document industrial control systems of medium complexity.
The program included UML modelling, design patterns for industrial applications
(ISA-88 and ISA-95), object-oriented programming in IEC 61131-3, distributed
programming in IEC 61499, and technologies for industrial integration (e.g.,
OPC UA and XML).

In the laboratory classes, the students developed the control system of a
flexible manufacturing cell, a project worth 65% of the final grade.
The system was composed of three subsystems:

- **Enterprise Resource Planning (ERP):** receives the client orders and
  computes the long-term production plan, including the orders to suppliers and
  the deliveries to clients
- **Manufacturing Execution System (MES):** schedules the daily production of
  the factory and supervises the production statistics
- **Programmable Logic Controller (PLC):** automates the factory using the
  Codesys soft-PLC

The communication between the MES and the PLC had to use OPC UA, while the
students could choose any technology between the ERP and the MES.
The factory itself was simulated with the
[Shop Floor Simulator (SFS)](https://github.com/arestivo/sfs), developed in Java
by André Restivo.

<figure markdown="span">
  ![Control system architecture with four layers: ERP, MES, and PLC, developed by the students, and the Shop Floor Simulator](assets/teaching/iind-architecture-light.svg#only-light){ width="560" loading=lazy }
  ![Control system architecture with four layers: ERP, MES, and PLC, developed by the students, and the Shop Floor Simulator](assets/teaching/iind-architecture-dark.svg#only-dark){ width="560" loading=lazy }
  <figcaption>Architecture of the control system developed by the students</figcaption>
</figure>

<figure markdown="span">
  ![Top view of the simulated plant with a warehouse, serial machines, parallel machines, a 3-axis portal, and a load/unload dock](assets/teaching/iind-shop-floor-light.svg#only-light){ loading=lazy }
  ![Top view of the simulated plant with a warehouse, serial machines, parallel machines, a 3-axis portal, and a load/unload dock](assets/teaching/iind-shop-floor-dark.svg#only-dark){ loading=lazy }
  <figcaption>Shop floor of the 2022/23 project, drawn from its <a href="https://github.com/sousarbarb/sfs/tree/devel_infi_202223">SFS configuration</a></figcaption>
</figure>

<figure markdown="span">
  ![Screenshot of the Shop Floor Simulator window with the plant of the 2022/23 project](assets/teaching/iind-sfs-screenshot.png){ loading=lazy }
  <figcaption>The same plant running in SFS</figcaption>
</figure>

I lectured two of the three laboratory classes in 2021/22 (74 students enrolled
in the course) and two of the four in 2022/23 (72 students).
My contributions were the following ones:

- Project supervision, helping the students to elaborate the architecture of
  their industrial control system
- Small development examples (e.g., usage of OPC UA with Codesys)
- [SFS release 1.1.5](https://github.com/sousarbarb/sfs/tree/devel_infi_202223),
  used in 2022/23 with minor later changes by Prof. Dr. Mário Jorge Sousa:
    - Plant configuration of that year and the respective list of input and
      output signals
    - Correction to the simulation step, which now discounts its own computation
      time so that the plant runs closer to real time

## Software Design (MSc in ECE @ FEUP) { #software-design }

_(September 2021 — March 2022, September 2022 — February 2023)_

This course (M.EEC001, 6 ECTS) taught software engineering concepts, methods,
and techniques, so that students could apply them in the design and development
of software systems.
The learning outcomes included documenting requirements with user stories,
UML modelling, object-oriented programming, unit testing, version control, and
the planning and management of an agile development process.

In the laboratory classes, teams of three or four students developed a software
project throughout the semester, worth 80% of the final grade.
Each project had to satisfy two of the following three requirements: a database,
a Graphical User Interface (GUI), and a client-server architecture.
The students could use any programming language, although we advised C++ or Java
so that we could support them during the development.

<figure markdown="span">
  ![Triangle with the three project requirements, database, GUI/UX, and client-server, and an example project for each pair](assets/teaching/psw-project-light.svg#only-light){ width="560" loading=lazy }
  ![Triangle with the three project requirements, database, GUI/UX, and client-server, and an example project for each pair](assets/teaching/psw-project-dark.svg#only-dark){ width="560" loading=lazy }
  <figcaption>Project requirements, with an example for each pair</figcaption>
</figure>

I lectured two of the eight laboratory classes in both 2021/22 (146 students
enrolled in the course) and 2022/23 (175 students).
My contributions were the following ones:

- Project supervision during the semester
- Documented examples of how to configure the C++ and Java development
  environments in Linux and Windows, including different compilation tools for
  C++ (make, CMake, and the JSON tasks of Visual Studio Code)
- Example programs with GUIs (Qt) and database connections (PostgreSQL)
- Unit test examples with GoogleTest

## Industrial Robotics (MSc in ECE @ FEUP) { #industrial-robotics }

_(February 2021 — June 2021)_

As a Trainee Assistant, I introduced a new topic in this course (EEC0093):
multivariable control of robot manipulators, based on inverse dynamics.
In independent joint control, each joint has its own controller and effects such
as gravity, inertia, and the coupling between joints are treated as
disturbances.
Multivariable control includes these effects in the control loop, improving the
tracking performance of the robot.
This work was part of the Special Topics course of my PhD, with the support of
Prof. Dr. António Paulo Moreira (supervisor) and Prof. Dr. Paulo G. Costa.

<figure markdown="span">
  ![Block diagram of inverse dynamics control with a trajectory planner, an outer loop controller, an inner loop controller, and the robot](assets/teaching/rind-inverse-dynamics-light.svg#only-light){ loading=lazy }
  ![Block diagram of inverse dynamics control with a trajectory planner, an outer loop controller, an inner loop controller, and the robot](assets/teaching/rind-inverse-dynamics-dark.svg#only-dark){ loading=lazy }
  <figcaption>Control architecture of inverse dynamics</figcaption>
</figure>

My contributions were the following ones:

- Theoretical class (two hours, in English) on the dynamics of robot
  manipulators, inverse dynamics control, and its application to a 3-link SCARA
  manipulator
- Laboratory work, lectured to four classes, in which the students implemented
  the two control loops in the SimTwo simulator and observed the effect of
  gravity with the robot in horizontal and vertical orientations
- Supporting material: laboratory guide, SimTwo base code, and MATLAB scripts to
  derive the dynamics of the robot with symbolic math

<div class="images" markdown>
<figure markdown="span">
  ![SCARA manipulator in the SimTwo simulator over a horizontal board](assets/teaching/rind-scara-horizontal.png){ loading=lazy }
  <figcaption>Horizontal SCARA in SimTwo</figcaption>
</figure>
<figure markdown="span">
  ![SCARA manipulator in the SimTwo simulator in front of a vertical board](assets/teaching/rind-scara-vertical.png){ loading=lazy }
  <figcaption>Vertical SCARA in SimTwo</figcaption>
</figure>
</div>

Links:
[[report]](https://doi.org/10.13140/RG.2.2.27306.13761)
[[presentation]](https://github.com/sousarbarb/pdeec-st/blob/main/doc/presentation.pdf)
[[guide]](https://github.com/sousarbarb/pdeec-st/blob/main/doc/guide.pdf)
[[code]](https://github.com/sousarbarb/pdeec-st)

## Project FEUP (BSc in ECE @ FEUP) { #project-feup }

_(September 2019 — November 2019)_

I was a tutor in this course.
