---
id: communication-model
title: ROS 2 Communication Model (Nodes, Topics, Services, Actions)
sidebar_position: 3
---

ROS 2 facilitates complex robot behaviors by providing a robust and flexible communication infrastructure. Understanding how different components of a robotic system interact is crucial for building effective AI agents. The core elements of this communication model, which collectively form the 'Robotic Nervous System,' are Nodes, Topics, Services, and Actions.

## Nodes

**Nodes** are the fundamental building blocks of a ROS 2 system. Each node is an executable process that performs a specific, modular computation (e.g., controlling a motor, processing sensor data, making navigation decisions). By breaking down a robot's functionality into small, independent nodes, development becomes more manageable, and components can be reused. In the context of AI robotics, an AI agent itself might run as one or more ROS 2 nodes, interacting with other nodes responsible for hardware control or sensor data acquisition.

## Topics

**Topics** provide a publish/subscribe communication mechanism for asynchronous, many-to-many data streaming. Nodes publish messages to a topic, and any node subscribed to that topic receives those messages. This is ideal for continuous data streams like sensor readings (e.g., camera images, LiDAR scans) or odometry data. AI agents often subscribe to sensor topics to gather environmental information and publish their decisions or commands to control topics.

## Services

**Services** enable synchronous, request/response communication between nodes. A service client sends a request to a service server and waits for a response. This is suitable for operations that require an immediate result, such as querying a robot's status or triggering a specific action (e.g., "get current pose," "toggle light"). For AI agents, services can be used to request specific processing tasks from dedicated perception or planning nodes, ensuring immediate feedback for critical decisions.

## Actions

**Actions** are designed for long-running, goal-oriented tasks that require feedback and allow preemption. An action client sends a goal to an action server, which then executes the task, providing periodic feedback on its progress and a final result. Clients can also cancel an ongoing action. This is perfect for tasks like "navigate to a location" or "pick up an object," where continuous monitoring and potential interruption are needed. AI agents leverage actions for complex behaviors, allowing them to monitor the execution of high-level commands and adapt their strategies based on real-time progress updates.
