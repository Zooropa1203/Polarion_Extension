import { PolarionService, WorkItem } from './polarionService';
import { TestCaseData } from './testCodeGenerator';

export class WorkItemService {
    constructor(private polarionService: PolarionService) {}

    async getWorkItem(projectId: string, workItemId: string): Promise<WorkItem | null> {
        return await this.polarionService.getWorkItem(projectId, workItemId);
    }

    async getRequirementWorkItems(projectId: string): Promise<WorkItem[]> {
        // Implementation to fetch all requirement work items
        // This would use Polarion's query API to filter by type
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            // Example query for requirement work items
            const response = await client.get(`/projects/${projectId}/workitems`, {
                params: {
                    query: 'type:requirement',
                    fields: 'id,title,description,status,type'
                }
            });

            return response.data || [];
        } catch (error) {
            console.error('Failed to get requirement work items:', error);
            return [];
        }
    }

    async createTestCaseWorkItem(projectId: string, testCaseData: TestCaseData): Promise<string | null> {
        try {
            const workItemData: Partial<WorkItem> = {
                title: testCaseData.title,
                description: this.formatTestCaseDescription(testCaseData),
                type: 'testcase',
                customFields: {
                    testSteps: testCaseData.steps,
                    expectedResult: testCaseData.expectedResult,
                    linkedRequirement: testCaseData.requirementId
                }
            };

            return await this.polarionService.createWorkItem(projectId, workItemData);
        } catch (error) {
            console.error('Failed to create test case work item:', error);
            return null;
        }
    }

    async linkWorkItems(projectId: string, sourceId: string, targetId: string, linkType: string = 'verifies'): Promise<boolean> {
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            const response = await client.post(`/projects/${projectId}/workitems/${sourceId}/links`, {
                targetId,
                linkType
            });

            return response.status === 201;
        } catch (error) {
            console.error('Failed to link work items:', error);
            return false;
        }
    }

    async updateWorkItemStatus(projectId: string, workItemId: string, status: string): Promise<boolean> {
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            const response = await client.patch(`/projects/${projectId}/workitems/${workItemId}`, {
                status
            });

            return response.status === 200;
        } catch (error) {
            console.error('Failed to update work item status:', error);
            return false;
        }
    }

    async searchWorkItems(projectId: string, query: string): Promise<WorkItem[]> {
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            const response = await client.get(`/projects/${projectId}/workitems`, {
                params: {
                    query,
                    fields: 'id,title,description,status,type'
                }
            });

            return response.data || [];
        } catch (error) {
            console.error('Failed to search work items:', error);
            return [];
        }
    }

    private formatTestCaseDescription(testCaseData: TestCaseData): string {
        let description = testCaseData.description + '\n\n';
        
        description += '## Test Steps:\n';
        testCaseData.steps.forEach((step, index) => {
            description += `${index + 1}. **Action:** ${step.action}\n`;
            description += `   **Expected Result:** ${step.expectedResult}\n\n`;
        });

        description += `## Overall Expected Result:\n${testCaseData.expectedResult}\n`;

        if (testCaseData.requirementId) {
            description += `\n## Linked Requirement:\n${testCaseData.requirementId}`;
        }

        return description;
    }

    async getWorkItemHistory(projectId: string, workItemId: string): Promise<any[]> {
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            const response = await client.get(`/projects/${projectId}/workitems/${workItemId}/history`);
            return response.data || [];
        } catch (error) {
            console.error('Failed to get work item history:', error);
            return [];
        }
    }

    async addCommentToWorkItem(projectId: string, workItemId: string, comment: string): Promise<boolean> {
        try {
            const client = this.polarionService.getClient();
            if (!client) {
                throw new Error('Not connected to Polarion');
            }

            const response = await client.post(`/projects/${projectId}/workitems/${workItemId}/comments`, {
                text: comment
            });

            return response.status === 201;
        } catch (error) {
            console.error('Failed to add comment to work item:', error);
            return false;
        }
    }
}
