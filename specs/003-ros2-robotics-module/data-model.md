# Data Model: Module 1: The Robotic Nervous System (ROS 2)

**Purpose**: Define key conceptual entities for the ROS 2 Robotics Module.
**Created**: 2025-12-22

## Key Entities

### ROS 2 Node
- **Description**: An executable process that performs computation within the ROS 2 ecosystem.
- **Attributes**:
    - `name`: Unique identifier for the node (string)
    - `functionality`: Description of the tasks it performs (e.g., sensor data processing, motor control, AI decision-making) (string)
    - `communication_interfaces`: List of topics, services, or actions it uses (list of strings)

### ROS 2 Topic
- **Description**: A named data bus used for asynchronous, many-to-many communication between nodes.
- **Attributes**:
    - `name`: Unique identifier for the topic (string)
    - `message_type`: The type of data being exchanged (e.g., `sensor_msgs/msg/Image`, `geometry_msgs/msg/Twist`) (string)
    - `publishers`: List of nodes publishing to this topic (list of strings)
    - `subscribers`: List of nodes subscribing to this topic (list of strings)

### ROS 2 Service
- **Description**: A request/response mechanism for synchronous, one-to-one communication between nodes.
- **Attributes**:
    - `name`: Unique identifier for the service (string)
    - `service_type`: The request and response message types (string)
    - `client_nodes`: List of nodes that can call this service (list of strings)
    - `server_node`: The node providing this service (string)

### ROS 2 Action
- **Description**: A long-running, goal-oriented communication pattern that provides feedback and allows preemption.
- **Attributes**:
    - `name`: Unique identifier for the action (string)
    - `action_type`: The goal, feedback, and result message types (string)
    - `client_nodes`: List of nodes that can request this action (list of strings)
    - `server_node`: The node providing this action (string)

### rclpy
- **Description**: The Python client library for ROS 2, enabling Python applications to create nodes, publish/subscribe to topics, and use services/actions.
- **Attributes**: N/A (a library, not a data entity in this context)

### URDF (Unified Robot Description Format)
- **Description**: An XML format for describing the kinematic and dynamic properties of a robot, including its visual appearance and collision models.
- **Attributes**:
    - `robot_name`: The name of the robot (string)
    - `links`: Rigid bodies of the robot (e.g., base, arm segments, head) (list of strings)
    - `joints`: Connections between links, defining their relative motion (e.g., revolute, prismatic) (list of strings)
    - `geometry`: Visual and collision properties of links (e.g., mesh files, primitives) (N/A for conceptual model)

## Relationships

- **Node ↔ Topic**: Nodes can publish to and subscribe from topics.
- **Node ↔ Service**: Nodes can act as service clients or service servers.
- **Node ↔ Action**: Nodes can act as action clients or action servers.
- **rclpy**: Used by Python nodes to interact with ROS 2 topics, services, and actions.
- **URDF**: Describes the physical structure of a robot, which would then be controlled by ROS 2 nodes.
