# Quickstart Guide: Module 1: The Robotic Nervous System (ROS 2)

**Purpose**: Provide setup and conceptual overview for engaging with the ROS 2 Robotics Module.
**Created**: 2025-12-22

## Overview

This module provides a conceptual and architectural understanding of ROS 2 for humanoid robot control and communication, focusing on key components like nodes, topics, services, `rclpy` for Python-based AI agents, and URDF for robot modeling.

Since this module is primarily theoretical and content-based (Docusaurus Markdown chapters), there isn't a runnable application to "quickstart" in the traditional sense. However, to fully appreciate the concepts, it is highly recommended to have a basic ROS 2 development environment set up.

## Prerequisites

1.  **Operating System**: Ubuntu 22.04 LTS (recommended for ROS 2 development).
2.  **ROS 2 Installation**: Install a supported ROS 2 distribution (e.g., Humble Hawksbill) by following the official documentation: [docs.ros.org/en/humble/Installation.html](https://docs.ros.org/en/humble/Installation.html)
3.  **Python 3.10+**: Ensure Python is installed (usually comes with Ubuntu).
4.  **Colcon**: The ROS 2 build tool, typically installed with ROS 2 or via `sudo apt install python3-colcon-common-extensions`.

## Recommended Setup Steps (Conceptual Exploration)

To explore the concepts presented in this module, you can:

1.  **Create a ROS 2 Workspace**: A directory where you develop your ROS 2 packages.
    ```bash
    mkdir -p ~/ros2_ws/src
    cd ~/ros2_ws
    colcon build
    source install/setup.bash
    ```

2.  **Create a Simple Python Package**: For understanding `rclpy`.
    ```bash
    cd ~/ros2_ws/src
    ros2 pkg create --build-type ament_python my_python_pkg --dependencies rclpy
    # Then, you would add Python scripts (nodes) inside my_python_pkg/my_python_pkg/ to experiment.
    ```

3.  **Explore URDF**: Install `urdf_tutorial` package for examples.
    ```bash
    sudo apt install ros-humble-urdf-tutorial
    ros2 launch urdf_tutorial display.launch.py model:=`ros2 pkg prefix urdf_tutorial`/share/urdf_tutorial/urdf/01-myfirst.urdf
    ```

## Module Content Access

The content of this module will be available as Markdown chapters within the Docusaurus frontend:

`frontend/docs/ros2-robotics-module/`

To view the Docusaurus site locally, refer to the main project's `quickstart.md` if available, or follow standard Docusaurus local development:

```bash
cd frontend
npm install
npm start
```
