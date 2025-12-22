# Research Findings: Module 1: The Robotic Nervous System (ROS 2)

**Purpose**: Consolidate research on key technical decisions for the ROS 2 Robotics Module.
**Created**: 2025-12-22

## Decision: ROS 2 vs ROS 1

- **Chosen**: ROS 2
- **Rationale**: ROS 2 offers significant advantages over ROS 1, particularly in real-time capabilities, security, and scalability for multi-robot systems. Its decentralized DDS architecture eliminates the single point of failure of the ROS Master, making it more robust. Cross-platform support (Linux, Windows, macOS) and a more consistent API across languages also contribute to its selection.
- **Alternatives Considered**: ROS 1 (rejected due to lack of real-time support, centralized architecture, and weaker security features).

## Decision: Python agents (rclpy) vs C++ only (rclcpp) for ROS 2

- **Chosen**: Python agents (rclpy) for high-level control and AI/ML integration, with the understanding that C++ (rclcpp) would be used for performance-critical components if this were a full implementation.
- **Rationale**: For a conceptual and architectural module, Python (rclpy) offers faster development cycles and seamless integration with the rich Python AI/ML ecosystem, which is highly relevant to AI robotics. While C++ (rclcpp) provides superior performance for time-critical systems and high-frequency data processing, the module's focus is on conceptual understanding and bridging AI agents, where Python's ease of use and rapid prototyping are more beneficial. The module will highlight where C++ would be necessary in a production system.
- **Alternatives Considered**: Pure C++ (rclcpp) only (rejected for the conceptual focus due to slower development speed and steeper learning curve, less direct relevance for AI/ML integration examples at a conceptual level).
