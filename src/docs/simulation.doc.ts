import {
    createSimulationBody,
    updateSimulationBody,
    updateSimulationParams,
    deleteSimulationParam,
    duplicateSimulationParams,
    getSimulationsFromUserQuery
} from '../schemas/simulation.schema.js';
import { z } from 'zod';

const simulationResponse = z.object({
    id: z.number(),
    name: z.string(),
    start_date: z.iso.datetime(),
    userId: z.number(),
    parentId: z.number().nullable(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const simulationsListResponse = z.array(simulationResponse);

export const createSimulationDocs = {
    description: 'Create a new simulation',
    tags: ['simulations'],
    summary: 'Create simulation',
    body: createSimulationBody,
    response: {
        201: {
            description: 'Simulation created successfully',
            content: {
                'application/json': {
                    schema: simulationResponse,
                    examples: {
                        basicSimulation: {
                            summary: 'Basic simulation without parent',
                            value: {
                                id: 1,
                                name: 'Retirement Plan 2025',
                                start_date: '2025-01-01T00:00:00Z',
                                userId: 42,
                                parentId: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        childSimulation: {
                            summary: 'Child simulation with parent reference',
                            value: {
                                id: 2,
                                name: 'Aggressive Growth Scenario',
                                start_date: '2025-01-01T00:00:00Z',
                                userId: 42,
                                parentId: 1,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
                            }
                        },
                        customStartDate: {
                            summary: 'Simulation with custom start date',
                            value: {
                                id: 3,
                                name: 'Mid-Year Investment Plan',
                                start_date: '2025-06-15T00:00:00Z',
                                userId: 58,
                                parentId: null,
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T12:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        400: {
            description: 'Invalid request body',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            name: 'Retirement Plan 2025',
            userId: 42
        },
        {
            name: 'Aggressive Growth Scenario',
            userId: 42,
            parentId: 1
        },
        {
            name: 'Mid-Year Investment Plan',
            start_date: '2025-06-15T00:00:00Z',
            userId: 58
        }
    ]
};

export const updateSimulationDocs = {
    description: 'Update an existing simulation',
    tags: ['simulations'],
    summary: 'Update simulation',
    params: updateSimulationParams,
    body: updateSimulationBody,
    response: {
        200: {
            description: 'Simulation updated successfully',
            content: {
                'application/json': {
                    schema: simulationResponse,
                    examples: {
                        nameUpdate: {
                            summary: 'Update simulation name',
                            value: {
                                id: 1,
                                name: 'Updated Retirement Plan 2025',
                                start_date: '2025-01-01T00:00:00Z',
                                userId: 42,
                                parentId: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T14:00:00Z'
                            }
                        },
                        startDateUpdate: {
                            summary: 'Update start date',
                            value: {
                                id: 2,
                                name: 'Aggressive Growth Scenario',
                                start_date: '2025-02-01T00:00:00Z',
                                userId: 42,
                                parentId: 1,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T14:30:00Z'
                            }
                        },
                        parentUpdate: {
                            summary: 'Update parent reference',
                            value: {
                                id: 3,
                                name: 'Mid-Year Investment Plan',
                                start_date: '2025-06-15T00:00:00Z',
                                userId: 58,
                                parentId: 5,
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T15:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Simulation not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            name: 'Updated Retirement Plan 2025'
        },
        {
            start_date: '2025-02-01T00:00:00Z'
        },
        {
            parentId: 5
        }
    ]
};

export const deleteSimulationDocs = {
    description: 'Delete a simulation',
    tags: ['simulations'],
    summary: 'Delete simulation',
    params: deleteSimulationParam,
    response: {
        204: {
            description: 'Simulation deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Simulation not found',
            content: {
                'application/json': {
                    schema: {
                        type: 'object',
                        properties: {
                            error: { type: 'string' }
                        }
                    },
                    examples: {
                        notFound: {
                            summary: 'Simulation does not exist',
                            value: {
                                error: 'Simulation with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid simulation ID format'
                            }
                        },
                        hasChildren: {
                            summary: 'Cannot delete simulation with children',
                            value: {
                                error: 'Cannot delete simulation with child simulations'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const duplicateSimulationDocs = {
    description: 'Duplicate an existing simulation',
    tags: ['simulations'],
    summary: 'Duplicate simulation',
    params: duplicateSimulationParams,
    response: {
        201: {
            description: 'Simulation duplicated successfully',
            content: {
                'application/json': {
                    schema: simulationResponse,
                    examples: {
                        basicDuplicate: {
                            summary: 'Duplicate without modifications',
                            value: {
                                id: 4,
                                name: 'Copy of Retirement Plan 2025',
                                start_date: '2025-01-01T00:00:00Z',
                                userId: 42,
                                parentId: 1,
                                createdAt: '2025-09-30T16:00:00Z',
                                updatedAt: '2025-09-30T16:00:00Z'
                            }
                        },
                        scenarioDuplicate: {
                            summary: 'Duplicate for scenario testing',
                            value: {
                                id: 5,
                                name: 'Copy of Aggressive Growth Scenario',
                                start_date: '2025-01-01T00:00:00Z',
                                userId: 42,
                                parentId: 2,
                                createdAt: '2025-09-30T16:30:00Z',
                                updatedAt: '2025-09-30T16:30:00Z'
                            }
                        },
                        crossUserDuplicate: {
                            summary: 'Duplicate for different user',
                            value: {
                                id: 6,
                                name: 'Copy of Mid-Year Investment Plan',
                                start_date: '2025-06-15T00:00:00Z',
                                userId: 58,
                                parentId: 3,
                                createdAt: '2025-09-30T17:00:00Z',
                                updatedAt: '2025-09-30T17:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Simulation not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};

export const getSimulationsByUserDocs = {
    description: 'Get all simulations for a specific user',
    tags: ['simulations'],
    summary: 'Get user simulations',
    querystring: getSimulationsFromUserQuery,
    response: {
        200: {
            description: 'List of simulations',
            content: {
                'application/json': {
                    schema: simulationsListResponse,
                    examples: {
                        multipleSimulations: {
                            summary: 'User with multiple simulations',
                            value: [
                                {
                                    id: 1,
                                    name: 'Retirement Plan 2025',
                                    start_date: '2025-01-01T00:00:00Z',
                                    userId: 42,
                                    parentId: null,
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    name: 'Aggressive Growth Scenario',
                                    start_date: '2025-01-01T00:00:00Z',
                                    userId: 42,
                                    parentId: 1,
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                }
                            ]
                        },
                        singleSimulation: {
                            summary: 'User with single simulation',
                            value: [
                                {
                                    id: 3,
                                    name: 'Mid-Year Investment Plan',
                                    start_date: '2025-06-15T00:00:00Z',
                                    userId: 58,
                                    parentId: null,
                                    createdAt: '2025-09-30T12:00:00Z',
                                    updatedAt: '2025-09-30T12:00:00Z'
                                }
                            ]
                        },
                        noSimulations: {
                            summary: 'User with no simulations',
                            value: []
                        }
                    }
                }
            }
        },
        400: {
            description: 'Invalid user ID',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};
