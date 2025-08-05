import axios, { AxiosInstance } from 'axios';

export interface PolarionConfig {
    serverUrl: string;
    username: string;
    password: string;
}

export interface WorkItem {
    id: string;
    title: string;
    description: string;
    type: string;
    status: string;
    project: string;
    customFields?: { [key: string]: any };
}

export class PolarionService {
    private client: AxiosInstance | null = null;
    private config: PolarionConfig | null = null;
    private connected: boolean = false;

    constructor() {
        // Initialize service
    }

    async connect(serverUrl: string, username: string, password: string): Promise<boolean> {
        try {
            this.config = { serverUrl, username, password };
            
            // Create axios client with basic auth
            this.client = axios.create({
                baseURL: `${serverUrl}/polarion/ws/services/rest/v1`,
                auth: {
                    username,
                    password
                },
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                timeout: 10000
            });

            // Test connection by getting server info
            const response = await this.client.get('/projects');
            
            if (response.status === 200) {
                this.connected = true;
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Failed to connect to Polarion:', error);
            this.connected = false;
            return false;
        }
    }

    isConnected(): boolean {
        return this.connected && this.client !== null;
    }

    getClient(): AxiosInstance | null {
        return this.client;
    }

    getConfig(): PolarionConfig | null {
        return this.config;
    }

    async getProjects(): Promise<any[]> {
        if (!this.client) {
            throw new Error('Not connected to Polarion');
        }

        try {
            const response = await this.client.get('/projects');
            return response.data;
        } catch (error) {
            console.error('Failed to get projects:', error);
            throw error;
        }
    }

    async getWorkItem(projectId: string, workItemId: string): Promise<WorkItem | null> {
        if (!this.client) {
            throw new Error('Not connected to Polarion');
        }

        try {
            const response = await this.client.get(`/projects/${projectId}/workitems/${workItemId}`);
            
            if (response.status === 200 && response.data) {
                return {
                    id: response.data.id,
                    title: response.data.title,
                    description: response.data.description || '',
                    type: response.data.type,
                    status: response.data.status,
                    project: projectId,
                    customFields: response.data.customFields
                };
            }
            
            return null;
        } catch (error) {
            console.error(`Failed to get work item ${workItemId}:`, error);
            return null;
        }
    }

    async createWorkItem(projectId: string, workItemData: Partial<WorkItem>): Promise<string | null> {
        if (!this.client) {
            throw new Error('Not connected to Polarion');
        }

        try {
            const response = await this.client.post(`/projects/${projectId}/workitems`, {
                title: workItemData.title,
                description: workItemData.description,
                type: workItemData.type,
                customFields: workItemData.customFields
            });

            if (response.status === 201 && response.data) {
                return response.data.id;
            }

            return null;
        } catch (error) {
            console.error('Failed to create work item:', error);
            return null;
        }
    }
}
