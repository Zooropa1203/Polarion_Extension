<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Polarion Connector VS Code Extension

This is a VS Code extension project for integrating with Siemens Polarion ALM. Please use the get_vscode_api with a query as input to fetch the latest VS Code API references.

## Project Overview

This extension provides seamless integration between VS Code and Siemens Polarion ALM, focusing on:

1. **SW Requirement Management**: Fetch and analyze SW requirement WorkItems from Polarion
2. **Test Code Generation**: Automatically generate test code based on Polarion requirements
3. **Test Case WorkItem Creation**: Create Test Case WorkItems in Polarion based on implemented test code

## Architecture

- **Extension Entry Point**: `src/extension.ts` - Main extension activation and command registration
- **Services Layer**:
  - `PolarionService`: Handles REST API communication with Polarion server
  - `TestCodeGenerator`: Generates test code from requirements and extracts test cases from code
  - `WorkItemService`: Manages WorkItem operations (CRUD, linking, searching)

## Development Guidelines

### VS Code Extension Patterns
- Use proper command registration with unique command IDs
- Implement configuration through VS Code settings
- Provide user feedback through information/error messages
- Handle authentication securely

### Polarion Integration
- Use Polarion REST API v1 endpoints
- Implement proper error handling for API calls
- Support basic authentication initially
- Cache connection state appropriately

### Test Code Generation
- Generate Jest-compatible test code
- Follow arrange-act-assert pattern
- Include proper test descriptions and comments
- Support multiple test types (unit, integration, e2e)

### Code Quality
- Use TypeScript with strict mode
- Follow proper async/await patterns
- Implement comprehensive error handling
- Add JSDoc comments for public methods

## Configuration

The extension supports these configuration options:
- `polarionConnector.serverUrl`: Polarion server URL
- `polarionConnector.projectId`: Default project ID
- `polarionConnector.username`: Username for authentication

## Commands

- `polarion-connector.connectToPolarion`: Establish connection to Polarion server
- `polarion-connector.generateTestFromRequirement`: Generate test code from SW requirement
- `polarion-connector.createTestCaseWorkItem`: Create Test Case WorkItem from test code

## API Integration Notes

When working with Polarion APIs, consider:
- Rate limiting and request throttling
- Proper error response handling
- Authentication token management
- Project-specific API endpoints
- WorkItem type definitions and custom fields
