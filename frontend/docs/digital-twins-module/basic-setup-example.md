---
id: basic-setup-example
sidebar_position: 7
---

# Basic Setup Example: Digital Twin with Gazebo and Unity

This section provides a conceptual walk-through for setting up a basic digital twin environment, integrating Gazebo for physics simulation and Unity for high-fidelity visualization, with ROS 2 acting as the communication backbone. This example focuses on the conceptual steps involved rather than providing specific code implementations, which can vary based on the robot, environment, and specific integration packages.

## Conceptual Setup Workflow

### Step 1: Robot Model Definition (URDF/SDF)

*   **Goal**: Describe your robot's physical and visual properties.
*   **Process**: Create a URDF (Unified Robot Description Format) or SDF (Simulation Description Format) file. This XML-based file specifies:
    *   **Links**: The rigid bodies of your robot (e.g., base, arm segments, wheels).
    *   **Joints**: The connections between links, defining their type (revolute, prismatic) and motion limits.
    *   **Inertial Properties**: Mass and inertia tensors for realistic physics simulation.
    *   **Visual and Collision Geometries**: Define the 3D meshes for rendering and collision detection.
*   **Example**: A simple conceptual setup for a digital twin would involve defining a robot's kinematic and dynamic properties.

### Step 2: Gazebo World Creation

*   **Goal**: Define the simulated environment and spawn your robot.
*   **Process**: Create a `.world` file (an SDF XML file) that describes the entire simulation scenario. This file includes:
    *   **Environment Properties**: Gravity, lighting, ground plane, and other static elements.
    *   **Robot Spawning**: Reference your URDF/SDF robot model and specify its initial pose (position and orientation) within the world.
    *   **Gazebo Plugins**: Add plugins for simulated sensors (e.g., LiDAR, cameras, IMUs) attached to your robot, and control interfaces for ROS 2.
*   **Example**: A `.world` file for a simple indoor environment with a robot, a few obstacles, and a configured gravity vector.

### Step 3: ROS 2 Integration in Gazebo

*   **Goal**: Enable communication between your simulated robot in Gazebo and external ROS 2 nodes.
*   **Process**: Utilize Gazebo's ROS 2 control plugins within your robot's SDF/URDF or world file. These plugins allow Gazebo to:
    *   **Publish Sensor Data**: Automatically publish data from simulated sensors (e.g., `/scan` for LiDAR, `/camera/image_raw` for camera) to ROS 2 topics.
    *   **Subscribe to Control Commands**: Receive commands (e.g., `/cmd_vel` for robot velocity, `/joint_states` for joint positions) from ROS 2 topics to control the simulated robot.
*   **Example**: A `libgazebo_ros_diff_drive.so` plugin in Gazebo to control a differential drive robot via the `/cmd_vel` topic.

### Step 4: Unity Project Setup and Robot Import

*   **Goal**: Prepare Unity for high-fidelity visualization and import your robot model.
*   **Process**:
    *   Create a new Unity 3D project.
    *   Import relevant Unity Robotics Hub packages, especially the URDF Importer and `ROS-TCP-Connector` or `ros2-for-unity` for communication.
    *   Use the URDF Importer to convert your robot's URDF file into a Unity GameObject hierarchy. This visually represents your robot within the Unity scene.
*   **Example**: Importing `my_robot.urdf` into Unity, creating a `MyRobot` GameObject with its meshes and joint structure.

### Step 5: ROS 2 Communication in Unity

*   **Goal**: Establish real-time data exchange between Unity and the ROS 2 ecosystem (including Gazebo).
*   **Process**: Write C# scripts in Unity that use the `ros2-for-unity` or `ROS-TCP-Connector` library to:
    *   **Subscribe to ROS 2 Topics**: Listen for robot state updates (e.g., joint positions, current pose) published by Gazebo or a ROS 2 controller. Update the Unity robot model's corresponding joints/transforms.
    *   **Publish to ROS 2 Topics**: Send data from virtual Unity sensors (e.g., a virtual camera stream) or human-robot interaction inputs to ROS 2 topics for AI processing or Gazebo control.
*   **Example**: A Unity script subscribing to `/joint_states` from Gazebo to animate the virtual robot's joints, and publishing `/cmd_vel` for teleoperation.

### Step 6: High-Fidelity Visualization in Unity

*   **Goal**: Enhance the visual realism of your digital twin in Unity.
*   **Process**: Utilize Unity's powerful rendering features:
    *   **Textures and Materials**: Apply realistic textures and physically-based rendering (PBR) materials to your robot and environment assets.
    *   **Lighting**: Set up realistic lighting, including directional lights, point lights, and global illumination, to match desired real-world conditions.
    *   **Post-Processing**: Apply effects like anti-aliasing, depth of field, bloom, and color grading for a polished, photorealistic look.
    *   **Virtual Cameras**: Configure virtual cameras in Unity to simulate different sensor viewpoints (e.g., onboard robot cameras, overhead views) and stream their output to ROS 2 topics.
*   **Example**: Designing a highly detailed warehouse environment in Unity with dynamic lighting and visual effects to simulate various operational scenarios.

### Step 7: External AI Agent Development

*   **Goal**: Develop AI logic that interacts with the digital twin.
*   **Process**: Create an external AI agent (e.g., a Python script using `rclpy`) that:
    *   **Subscribes to Sensor Data**: Receives simulated sensor data (point clouds, images, IMU readings) from ROS 2 topics.
    *   **Perceives and Processes**: Uses machine learning models to interpret the sensor data and understand the environment.
    *   **Generates Commands**: Computes control commands (e.g., joint velocities, target poses) based on its AI logic.
    *   **Publishes Commands**: Sends these commands back to the ROS 2 topics that Gazebo subscribes to, thus controlling the simulated robot.
*   **Example**: A Python-based reinforcement learning agent that subscribes to `/camera/depth_image` and `/imu/data` and publishes `geometry_msgs/msg/Twist` to `/cmd_vel` for autonomous navigation.