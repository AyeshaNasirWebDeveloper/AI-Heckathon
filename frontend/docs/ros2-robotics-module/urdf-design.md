---
id: urdf-design
title: Humanoid URDF Design
sidebar_position: 5
---

The Unified Robot Description Format (URDF) is an XML format for describing all aspects of a robot. In ROS 2, URDF files are crucial for defining the kinematic and dynamic properties of a robot, as well as its visual representation.

## URDF Basics

A URDF file defines a robot as a set of `links` (rigid bodies) and `joints` (connections between links).

*   **Links**: Represent the physical parts of the robot (e.g., torso, arm, leg). Each link can have associated visual and collision properties, as well as inertial properties.
*   **Joints**: Define how links are connected and their degrees of freedom. Common joint types include `revolute` (rotational), `prismatic` (linear), and `fixed`.

## Humanoid Robot Design with URDF

Designing a humanoid robot in URDF involves meticulously defining each body segment (e.g., head, neck, torso, shoulders, arms, hands, hips, legs, feet) as a link and specifying the joints that connect them. This hierarchical structure allows for accurate simulation, motion planning, and control of complex humanoid robots within the ROS 2 environment.

Key considerations for humanoid URDF design include:
*   **Kinematics**: Forward and inverse kinematics are derived from the joint and link definitions, allowing the robot to calculate end-effector positions or determine joint angles needed to reach a target pose.
*   **Dynamics**: Inertial properties of links are essential for dynamic simulations and control.
*   **Visual Representation**: CAD models can be linked to URDF to provide a realistic visualization of the robot in tools like RViz.
