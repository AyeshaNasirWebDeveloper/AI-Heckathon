<!--
Sync Impact Report:
Version change: 0.0.0 -> 1.0.0 (MAJOR: Initial constitution definition)
Modified principles: None (all new)
Added sections: Purpose, Standards, Constraints, Success Criteria
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ⚠ pending
  - .specify/templates/spec-template.md: ⚠ pending
  - .specify/templates/tasks-template.md: ⚠ pending
  - .specify/templates/commands/sp.constitution.md: ✅ updated
  - .specify/templates/commands/sp.phr.md: ⚠ pending
  - .specify/templates/commands/sp.plan.md: ⚠ pending
  - .specify/templates/commands/sp.specify.md: ⚠ pending
  - .specify/templates/commands/sp.tasks.md: ⚠ pending
Follow-up TODOs:
  - TODO(RATIFICATION_DATE): Determine original ratification date.
  - TODO(SUCCESS_CRITERIA_TRUNCATED): Complete the success criteria.
-->
# AI-native Robotics Book with RAG, Personalization, and Multilingual Support Constitution

## Purpose
Create a spec-driven, AI-authored robotics book using Docusaurus, Claude Code, and Spec-Kit Plus, deployed on GitHub Pages.

## Core Principles

### I. Spec-first Chapter and Module Development
Every chapter and module MUST be developed spec-first. Content creation MUST be driven by a detailed specification.

### II. Claude Code as Primary Authoring Agent
Claude Code MUST be the primary authoring agent for generating book content.

### III. Verifiable Content Traceable to Specs
All content produced MUST be verifiable and directly traceable back to its corresponding specification.

### IV. RAG-based Chatbot Answers Strictly from Book Content
The RAG-based chatbot MUST provide answers strictly from the book's content, preventing hallucinations.

### V. User-aware Personalization
The book MUST support user-aware personalization based on the user's signup background.

### VI. Chapter-level Personalization and Urdu Translation
The system MUST provide chapter-level personalization and support Urdu translation for book content.

### VII. Reusable Intelligence via Claude Subagents and Skills
The system MUST leverage Claude subagents and skills to create reusable intelligence for content generation and other tasks.

## Standards

### Module and Chapter Definition
Each module MUST be defined by a spec, and each chapter MUST be linked to a spec section.

### RAG Query Support
The RAG system MUST support “selected text only” queries.

### Chatbot Accuracy
The chatbot MUST NOT produce hallucinated answers.

### Versioned Governance
The book's evolution MUST follow versioned governance.

## Constraints

### Platform
The book MUST be built with Docusaurus and hosted on GitHub Pages.

### Backend and Database
The backend MUST use FastAPI. The vector database MUST be Qdrant Cloud (free tier).

### Authentication
Authentication MUST be implemented using `better-auth`.

## Success Criteria

### Book Rendering
The book MUST render correctly on GitHub Pages.

### RAG Chatbot Accuracy
The RAG chatbot MUST provide answers only from the book content.

### User Personalization
Logged-in users can TODO(SUCCESS_CRITERIA_TRUNCATED): Complete the success criteria.

## Governance
This Constitution supersedes all other practices and guidelines within the project. Amendments require clear documentation, formal approval, and a defined migration plan for affected components.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-12-17
