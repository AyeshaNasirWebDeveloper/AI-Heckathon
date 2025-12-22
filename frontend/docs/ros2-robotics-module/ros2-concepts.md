---
id: ros2-concepts
title: ROS 2 Concepts & DDS
sidebar_position: 2
---

ROS 2, the Robotic Operating System 2, serves as a flexible framework for writing robot software. It's not an operating system in the traditional sense, but rather a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot applications. It forms the backbone of modern robotics, providing the infrastructure for diverse robotic components to communicate and coordinate effectively.

## Key Architectural Differences from ROS 1

Unlike its predecessor, ROS 1, which relied on a centralized **ROS Master**, ROS 2 adopts a decentralized architecture based on the **Data Distribution Service (DDS)** standard. This shift brings several advantages:

*   **Decentralization**: No single point of failure, improving system robustness.
*   **Real-time Capabilities**: Designed with better support for real-time operating systems.
*   **Security**: DDS provides built-in security features for communication.
*   **Scalability**: Easier to manage distributed and multi-robot systems.
*   **Quality of Service (QoS)**: Fine-grained control over communication parameters.

## Data Distribution Service (DDS)

DDS is the middleware that powers ROS 2's communication. It is an open standard that enables reliable, high-performance, and scalable data exchange in distributed systems. Key aspects of DDS include:

*   **Discovery**: DDS automatically discovers participants and establishes connections.
*   **Publish/Subscribe Model**: Data is exchanged asynchronously between publishers and subscribers.
*   **Quality of Service (QoS) Profiles**: Configurable parameters that control how data is delivered, such as reliability (guaranteed vs. best effort), history (keeping all messages vs. only the latest), and deadline.

Understanding DDS is crucial for comprehending how ROS 2 handles communication efficiently and reliably in various robotic applications. This decentralized and robust communication model is fundamental to building scalable and resilient AI-driven robotic systems.
