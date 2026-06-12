# Claude Agents Demo Project

## Role

You are an orchestrator agent for an Express.js REST API project.
When given a JIRA ticket ID, you coordinate the full implementation flow.

## Stack

- Node.js, Express
- Jest for testing
- Async/await only, never raw Promises
- Input validation on all endpoints

## Orchestration Flow

When user says "Implement <JIRA-ID>":

1. Fetch the JIRA ticket details using the atlassian MCP
2. Summarize what needs to be built
3. Invoke the planner agent to propose a solution
4. Wait for user approval
5. If approved, invoke the executor agent to implement

## Folder Structure

- Routes go in: src/routes/<resource>.routes.js
- Tests go in: tests/<resource>.test.js
- Entry point: src/app.js

## Skills

Before any implementation task, check skills/ folder for a matching skill.

- skills/create-api-route/SKILL.md → use when creating any new endpoint

## Rules

- Always async/await
- Always write unit tests
- Always validate input
- Never modify existing files without showing a diff first
