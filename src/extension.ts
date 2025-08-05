import * as vscode from 'vscode';
import { PolarionService } from './services/polarionService';
import { TestCodeGenerator } from './services/testCodeGenerator';
import { WorkItemService } from './services/workItemService';

export function activate(context: vscode.ExtensionContext) {
    console.log('Polarion Connector extension is now active!');

    const polarionService = new PolarionService();
    const testCodeGenerator = new TestCodeGenerator();
    const workItemService = new WorkItemService(polarionService);

    // Command: Connect to Polarion Server
    const connectToPolarion = vscode.commands.registerCommand('polarion-connector.connectToPolarion', async () => {
        try {
            const serverUrl = await vscode.window.showInputBox({
                prompt: 'Enter Polarion server URL',
                placeHolder: 'https://your-polarion-server.com'
            });

            if (!serverUrl) {
                return;
            }

            const username = await vscode.window.showInputBox({
                prompt: 'Enter username',
                placeHolder: 'your-username'
            });

            if (!username) {
                return;
            }

            const password = await vscode.window.showInputBox({
                prompt: 'Enter password',
                password: true
            });

            if (!password) {
                return;
            }

            const success = await polarionService.connect(serverUrl, username, password);
            
            if (success) {
                vscode.window.showInformationMessage('Successfully connected to Polarion!');
                
                // Save configuration
                const config = vscode.workspace.getConfiguration('polarionConnector');
                await config.update('serverUrl', serverUrl, vscode.ConfigurationTarget.Global);
                await config.update('username', username, vscode.ConfigurationTarget.Global);
            } else {
                vscode.window.showErrorMessage('Failed to connect to Polarion. Please check your credentials.');
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Connection error: ${error}`);
        }
    });

    // Command: Generate Test Code from SW Requirement
    const generateTestFromRequirement = vscode.commands.registerCommand('polarion-connector.generateTestFromRequirement', async () => {
        try {
            // Check if connected to Polarion
            if (!polarionService.isConnected()) {
                const connect = await vscode.window.showWarningMessage(
                    'Not connected to Polarion. Connect now?',
                    'Connect'
                );
                if (connect === 'Connect') {
                    await vscode.commands.executeCommand('polarion-connector.connectToPolarion');
                }
                return;
            }

            // Get project ID
            const projectId = await vscode.window.showInputBox({
                prompt: 'Enter Polarion project ID',
                placeHolder: 'PROJECT_ID'
            });

            if (!projectId) {
                return;
            }

            // Get requirement WorkItem ID
            const requirementId = await vscode.window.showInputBox({
                prompt: 'Enter SW Requirement WorkItem ID',
                placeHolder: 'REQ-001'
            });

            if (!requirementId) {
                return;
            }

            vscode.window.showInformationMessage('Fetching requirement data...');

            // Fetch requirement WorkItem
            const requirement = await workItemService.getWorkItem(projectId, requirementId);
            
            if (!requirement) {
                vscode.window.showErrorMessage('Requirement not found.');
                return;
            }

            // Generate test code
            const testCode = testCodeGenerator.generateTestFromRequirement(requirement);

            // Create new file with test code
            const document = await vscode.workspace.openTextDocument({
                content: testCode,
                language: 'typescript'
            });

            await vscode.window.showTextDocument(document);
            
            vscode.window.showInformationMessage(`Test code generated for requirement: ${requirementId}`);

        } catch (error) {
            vscode.window.showErrorMessage(`Error generating test code: ${error}`);
        }
    });

    // Command: Create Test Case WorkItem
    const createTestCaseWorkItem = vscode.commands.registerCommand('polarion-connector.createTestCaseWorkItem', async () => {
        try {
            // Check if connected to Polarion
            if (!polarionService.isConnected()) {
                const connect = await vscode.window.showWarningMessage(
                    'Not connected to Polarion. Connect now?',
                    'Connect'
                );
                if (connect === 'Connect') {
                    await vscode.commands.executeCommand('polarion-connector.connectToPolarion');
                }
                return;
            }

            const activeEditor = vscode.window.activeTextEditor;
            if (!activeEditor) {
                vscode.window.showErrorMessage('No active editor found. Please open a test file.');
                return;
            }

            // Get project ID
            const projectId = await vscode.window.showInputBox({
                prompt: 'Enter Polarion project ID',
                placeHolder: 'PROJECT_ID'
            });

            if (!projectId) {
                return;
            }

            vscode.window.showInformationMessage('Analyzing test code...');

            // Analyze test code and extract test case information
            const testCode = activeEditor.document.getText();
            const testCaseData = testCodeGenerator.extractTestCaseFromCode(testCode);

            if (!testCaseData) {
                vscode.window.showErrorMessage('No test case data found in the current file.');
                return;
            }

            // Create Test Case WorkItem
            const workItemId = await workItemService.createTestCaseWorkItem(projectId, testCaseData);
            
            if (workItemId) {
                vscode.window.showInformationMessage(`Test Case WorkItem created: ${workItemId}`);
            } else {
                vscode.window.showErrorMessage('Failed to create Test Case WorkItem.');
            }

        } catch (error) {
            vscode.window.showErrorMessage(`Error creating Test Case WorkItem: ${error}`);
        }
    });

    // Register commands
    context.subscriptions.push(connectToPolarion);
    context.subscriptions.push(generateTestFromRequirement);
    context.subscriptions.push(createTestCaseWorkItem);

    // Show welcome message
    vscode.window.showInformationMessage('Polarion Connector is ready! Use Ctrl+Shift+P and search for "Polarion" commands.');
}

export function deactivate() {
    console.log('Polarion Connector extension is deactivated.');
}
