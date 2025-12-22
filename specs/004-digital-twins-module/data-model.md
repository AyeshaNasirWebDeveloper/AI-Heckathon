# Data Model: Digital Twins with Gazebo and Unity Module

This document outlines the key entities and conceptual data flow for the "Digital Twins with Gazebo and Unity" module, based on the feature specification and research findings.

## Key Entities

- **Digital Twin**: A virtual representation of a physical robotic system. This entity encompasses the entire simulated environment, including the robot model, physics engine, and sensor data.
  - **Fields**:
    - `robot_model`: Represents the simulated robot (e.g., URDF or SDF description).
    - `simulation_environment`: Defines the virtual world (e.g., Gazebo world file or Unity scene).
    - `sensor_data`: Stream of data from simulated sensors (LiDAR, depth camera, IMU).
    - `control_commands`: Commands sent to the simulated robot (e.g., joint velocities, force commands).

- **Gazebo**: The open-source robot simulator primarily responsible for accurate physics simulation and robot control.
  - **Key Aspects**:
    - **Physics Engine**: Handles gravity, collisions, and other physical interactions.
    - **Robot Spawning**: Manages the loading and placement of robot models and world files.
    - **Plugins**: Provides extensibility for custom sensor models, control interfaces, and environmental interactions.

- **Unity**: A real-time 3D development platform used for high-fidelity visualization, rendering, and interactive environments.
  - **Key Aspects**:
    - **Rendering Engine**: Responsible for realistic visual output.
    - **Scene Management**: Manages the virtual environment and its assets.
    - **Interaction**: Enables human-robot interaction within the simulated environment.
    - **ROS 2 for Unity**: Facilitates communication with ROS 2.

- **Simulated Sensors**: Virtual sensors (LiDAR, depth cameras, IMUs) that generate data mimicking real-world sensor outputs.
  - **Fields**:
    - `type`: Type of sensor (e.g., LiDAR, DepthCamera, IMU).
    - `data_format`: Format of the sensor data (e.g., PointCloud2, Image, Imu).
    - `sampling_rate`: Frequency at which sensor data is generated.

- **Communication Bridge**: The mechanism (e.g., ROS 2) facilitating data exchange and control between Gazebo/Unity and external AI agents or controllers.
  - **Key Aspects**:
    - **Nodes**: ROS 2 nodes in Gazebo/Unity for publishing/subscribing data.
    - **Topics**: Asynchronous data streams for sensor data and control commands.
    - **Services/Actions**: Synchronous request/response and goal-oriented communication.

## Conceptual Data Flow

1.  **Environment Setup**: A Gazebo world (with robot model) and a Unity scene are initialized.
2.  **Sensor Data Generation**: Simulated sensors within Gazebo/Unity generate data.
3.  **Data Transmission**: Sensor data is published to ROS 2 topics via the communication bridge.
4.  **AI Agent Processing**: An external AI agent (e.g., Python-based) subscribes to ROS 2 topics, processes sensor data, and makes decisions.
5.  **Command Generation**: The AI agent generates control commands based on its decisions.
6.  **Command Transmission**: Control commands are published to ROS 2 topics.
7.  **Robot Control**: Gazebo/Unity subscribes to ROS 2 topics to receive and apply control commands to the simulated robot.
8.  **Visualization**: Unity renders the simulated environment and robot state with high fidelity.