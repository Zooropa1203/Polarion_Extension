# Polarion Connector

A VS Code extension for seamless integration with Siemens Polarion ALM, enabling efficient management of SW Requirements and Test Cases.

## Features

### 🔗 **Polarion Integration**
- Connect to Polarion server with secure authentication
- Browse and access Polarion projects
- Fetch SW Requirement WorkItems

### 🧪 **Test Code Generation**
- Automatically generate test code from SW Requirements
- Support for multiple test frameworks (Jest, Mocha, etc.)
- Generate unit, integration, and end-to-end tests
- Follow industry best practices (Arrange-Act-Assert pattern)

### 📋 **Test Case Management**
- Create Test Case WorkItems in Polarion from test code
- Automatic linking between requirements and test cases
- Extract test case information from existing code
- Maintain traceability between code and requirements

## Getting Started

### Prerequisites
- VS Code 1.74.0 or higher
- Node.js 16.x or higher
- Access to Siemens Polarion ALM server

### Installation
1. Install the extension from VS Code marketplace
2. Reload VS Code

### Configuration
1. Open VS Code settings (Ctrl+,)
2. Search for "Polarion Connector"
3. Configure your Polarion server settings:
   - **Server URL**: Your Polarion server URL (e.g., `https://your-polarion-server.com`)
   - **Project ID**: Default project ID to work with
   - **Username**: Your Polarion username

## Usage

### Connect to Polarion
1. Open Command Palette (Ctrl+Shift+P)
2. Run command: `Polarion: Connect to Polarion Server`
3. Enter your Polarion credentials when prompted

### Generate Test Code from Requirements
1. Open Command Palette (Ctrl+Shift+P)
2. Run command: `Polarion: Generate Test Code from SW Requirement`
3. Enter the project ID and requirement WorkItem ID
4. The extension will fetch the requirement and generate corresponding test code

### Create Test Case WorkItem
1. Open a test file in VS Code
2. Open Command Palette (Ctrl+Shift+P)
3. Run command: `Polarion: Create Test Case WorkItem`
4. Enter the target project ID
5. The extension will analyze your test code and create a corresponding Test Case WorkItem in Polarion

## Commands

| Command | Description |
|---------|-------------|
| `Polarion: Connect to Polarion Server` | Establish connection to Polarion server |
| `Polarion: Generate Test Code from SW Requirement` | Generate test code based on requirement WorkItem |
| `Polarion: Create Test Case WorkItem` | Create Test Case WorkItem from test code |

## Settings

| Setting | Description | Default |
|---------|-------------|---------|
| `polarionConnector.serverUrl` | Polarion server URL | `""` |
| `polarionConnector.projectId` | Default Polarion project ID | `""` |
| `polarionConnector.username` | Polarion username | `""` |

## Development

### Building from Source
```bash
# Clone the repository
git clone <repository-url>
cd polarion-extension

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes
npm run watch
```

### Running the Extension
1. Press F5 to launch a new Extension Development Host window
2. Test the extension commands in the new window

### Project Structure
```
src/
├── extension.ts              # Main extension entry point
└── services/
    ├── polarionService.ts    # Polarion REST API integration
    ├── testCodeGenerator.ts  # Test code generation logic
    └── workItemService.ts    # WorkItem management operations
```

## API Integration

This extension integrates with Polarion REST API v1. Supported operations include:
- Authentication and connection management
- WorkItem CRUD operations
- Project and resource browsing
- Test case creation and linking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and ensure code quality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and feature requests, please visit our [GitHub repository](https://github.com/your-repo/polarion-connector).

## Roadmap

- [ ] Enhanced authentication methods (OAuth, SAML)
- [ ] Bulk operations for WorkItems
- [ ] Test execution result reporting
- [ ] Custom test templates
- [ ] Integration with additional test frameworks
- [ ] Advanced WorkItem filtering and search
