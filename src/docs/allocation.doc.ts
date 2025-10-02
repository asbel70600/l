import { duplicateSimulationParams } from '@/schemas/simulation.schema.js';
import {
    createAllocationBody,
    updateAllocationBody,
    updateAllocationParams,
    deleteAllocationParams,
    allocationsFromUserQuery,
    duplicateAllocationBody
} from '../schemas/.old/allocation.schema.js';
import { z } from 'zod';

const allocationResponse = z.object({
    id: z.number(),
    name: z.string(),
    value: z.number(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const allocationsListResponse = z.array(allocationResponse);

export const createAllocationDocs = {
    description: 'Create a new allocation',
    tags: ['allocations'],
    summary: 'Create allocation',
    body: createAllocationBody,
    response: {
        201: {
            description: 'Allocation created successfully',
            content: {
                'application/json': {
                    schema: allocationResponse,
                    examples: {
                        stocks: {
                            summary: 'Stock allocation',
                            value: {
                                id: 1,
                                name: 'Tech Stocks',
                                value: 5000.50,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        bonds: {
                            summary: 'Bond allocation',
                            value: {
                                id: 2,
                                name: 'Government Bonds',
                                value: 10000.00,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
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
            name: 'Tech Stocks',
            value: 5000.50
        },
        {
            name: 'Real Estate',
            value: 15000.00
        }
    ]
};

export const updateAllocationDocs = {
    description: 'Update an existing allocation',
    tags: ['allocations'],
    summary: 'Update allocation',
    params: updateAllocationParams,
    body: updateAllocationBody,
    response: {
        200: {
            description: 'Allocation updated successfully',
            content: {
                'application/json': {
                    schema: allocationResponse,
                    examples: {
                        nameUpdate: {
                            summary: 'Update name only',
                            value: {
                                id: 1,
                                name: 'Updated Tech Stocks',
                                value: 5000.50,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T12:00:00Z'
                            }
                        },
                        valueUpdate: {
                            summary: 'Update value only',
                            value: {
                                id: 1,
                                name: 'Tech Stocks',
                                value: 7500.75,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T12:30:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Allocation not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            name: 'Updated Tech Stocks'
        },
        {
            value: 7500.75
        }
    ]
};

export const deleteAllocationDocs = {
    description: 'Delete an allocation',
    tags: ['allocations'],
    summary: 'Delete allocation',
    params: deleteAllocationParams,
    response: {
        204: {
            description: 'Allocation deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Allocation not found',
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
                            summary: 'Allocation does not exist',
                            value: {
                                error: 'Allocation with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid allocation ID format'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getAllocationsByUserDocs = {
    description: 'Get all allocations for a specific user',
    tags: ['allocations'],
    summary: 'Get user allocations',
    querystring: allocationsFromUserQuery,
    response: {
        200: {
            description: 'List of allocations',
            content: {
                'application/json': {
                    schema: allocationsListResponse,
                    examples: {
                        multipleAllocations: {
                            summary: 'User with multiple allocations',
                            value: [
                                {
                                    id: 1,
                                    name: 'Tech Stocks',
                                    value: 5000.50,
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    name: 'Government Bonds',
                                    value: 10000.00,
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                }
                            ]
                        },
                        singleAllocation: {
                            summary: 'User with single allocation',
                            value: [
                                {
                                    id: 3,
                                    name: 'Real Estate Fund',
                                    value: 25000.00,
                                    createdAt: '2025-09-30T09:00:00Z',
                                    updatedAt: '2025-09-30T09:00:00Z'
                                }
                            ]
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


export const duplicateAllocationDocs = {
    description: 'duplicate and update an existing allocation',
    tags: ['allocations'],
    summary: 'Update allocation',
    params: duplicateSimulationParams,
    body: duplicateAllocationBody,
    response: {
        200: {
            description: 'Allocation updated successfully',
            content: {
                'application/json': {
                    schema: allocationResponse,
                    examples: {
                        nameUpdate: {
                            summary: 'Update name only',
                            value: {
                                id: 1,
                                name: 'Updated Tech Stocks',
                                value: 5000.50,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T12:00:00Z'
                            }
                        },
                        valueUpdate: {
                            summary: 'Update value only',
                            value: {
                                id: 1,
                                name: 'Tech Stocks',
                                value: 7500.75,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T12:30:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Allocation not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            name: 'Updated Tech Stocks'
        },
        {
            value: 7500.75
        }
    ]
};
