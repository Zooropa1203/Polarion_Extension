import { WorkItem } from './polarionService';

export interface TestCaseData {
    title: string;
    description: string;
    steps: TestStep[];
    expectedResult: string;
    requirementId?: string;
}

export interface TestStep {
    action: string;
    expectedResult: string;
}

export class TestCodeGenerator {
    
    generateTestFromRequirement(requirement: WorkItem): string {
        const className = this.sanitizeClassName(requirement.title);
        const testMethods = this.generateTestMethods(requirement);
        
        return `import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';

/**
 * Test suite for requirement: ${requirement.id}
 * Title: ${requirement.title}
 * Description: ${requirement.description}
 */
describe('${className} Tests', () => {
    
    beforeEach(() => {
        // Setup before each test
    });

    afterEach(() => {
        // Cleanup after each test
    });

${testMethods}
});

// Additional helper functions
class ${className}TestHelper {
    static setup(): void {
        // Test setup logic
    }

    static teardown(): void {
        // Test teardown logic
    }
}
`;
    }

    private generateTestMethods(requirement: WorkItem): string {
        const methods = [];
        
        // Generate basic positive test
        methods.push(`    it('should satisfy requirement ${requirement.id} - positive case', () => {
        // Arrange
        const testData = {
            // Test data setup
        };

        // Act
        const result = ${this.sanitizeMethodName(requirement.title)}_Implementation(testData);

        // Assert
        expect(result).toBeDefined();
        // Add specific assertions based on requirement
    });`);

        // Generate negative test
        methods.push(`    it('should handle invalid input for requirement ${requirement.id}', () => {
        // Arrange
        const invalidData = null;

        // Act & Assert
        expect(() => {
            ${this.sanitizeMethodName(requirement.title)}_Implementation(invalidData);
        }).toThrow();
    });`);

        // Generate boundary test
        methods.push(`    it('should handle boundary conditions for requirement ${requirement.id}', () => {
        // Arrange
        const boundaryData = {
            // Boundary test data
        };

        // Act
        const result = ${this.sanitizeMethodName(requirement.title)}_Implementation(boundaryData);

        // Assert
        expect(result).toBeDefined();
        // Add boundary-specific assertions
    });`);

        return methods.join('\n\n');
    }

    extractTestCaseFromCode(testCode: string): TestCaseData | null {
        try {
            // Extract test case information from code
            const titleMatch = testCode.match(/describe\(['"]([^'"]+)['"]/);
            const title = titleMatch ? titleMatch[1] : 'Generated Test Case';

            // Extract requirement ID from comments
            const reqMatch = testCode.match(/requirement:\s*([A-Z]+-\d+)/);
            const requirementId = reqMatch ? reqMatch[1] : undefined;

            // Extract test descriptions
            const testMatches = testCode.match(/it\(['"]([^'"]+)['"]/g);
            const steps: TestStep[] = [];

            if (testMatches) {
                testMatches.forEach((match, index) => {
                    const description = match.match(/it\(['"]([^'"]+)['"]/)?.[1] || '';
                    steps.push({
                        action: `Step ${index + 1}: ${description}`,
                        expectedResult: 'Test should pass'
                    });
                });
            }

            // Extract description from comments
            const descriptionMatch = testCode.match(/\* Description:\s*(.+)/);
            const description = descriptionMatch ? descriptionMatch[1] : 'Auto-generated test case from code';

            return {
                title,
                description,
                steps,
                expectedResult: 'All test cases should pass',
                requirementId
            };

        } catch (error) {
            console.error('Error extracting test case from code:', error);
            return null;
        }
    }

    private sanitizeClassName(title: string): string {
        return title
            .replace(/[^a-zA-Z0-9\s]/g, '')
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join('');
    }

    private sanitizeMethodName(title: string): string {
        return title
            .replace(/[^a-zA-Z0-9\s]/g, '')
            .split(' ')
            .map((word, index) => {
                if (index === 0) {
                    return word.toLowerCase();
                }
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            })
            .join('');
    }

    generateTestTemplate(testType: 'unit' | 'integration' | 'e2e' = 'unit'): string {
        const templates = {
            unit: `import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';

describe('Unit Test Suite', () => {
    
    beforeEach(() => {
        // Setup before each test
    });

    afterEach(() => {
        // Cleanup after each test
    });

    it('should pass basic test', () => {
        // Arrange
        const input = 'test';

        // Act
        const result = functionUnderTest(input);

        // Assert
        expect(result).toBeDefined();
    });
});`,
            integration: `import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';

describe('Integration Test Suite', () => {
    
    beforeAll(async () => {
        // Setup before all tests
    });

    afterAll(async () => {
        // Cleanup after all tests
    });

    it('should integrate components correctly', async () => {
        // Arrange
        const testData = {};

        // Act
        const result = await integrationFunction(testData);

        // Assert
        expect(result).toBeDefined();
    });
});`,
            e2e: `import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';

describe('End-to-End Test Suite', () => {
    
    beforeAll(async () => {
        // Setup test environment
    });

    afterAll(async () => {
        // Cleanup test environment
    });

    it('should complete end-to-end workflow', async () => {
        // Arrange
        const testScenario = {};

        // Act
        const result = await e2eWorkflow(testScenario);

        // Assert
        expect(result).toBeDefined();
    });
});`
        };

        return templates[testType];
    }
}
