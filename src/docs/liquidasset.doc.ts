import {
    createLiquidAssetBody,
    updateLiquidAssetBody,
    updateLiquidAssetParams,
    deleteLiquidAssetParams,
    liquidAssetsFromSimulationQuery,
} from '../schemas/liquidasset.schema.js';
import { z } from 'zod';

const financialResponse = z.object({
    id: z.number(),
    allocationId: z.number(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const financialsListResponse = z.array(financialResponse);

export const createAssetDocs = {
    description: 'Create a new financial record',
    tags: ['financials'],
    summary: 'Create financial',
    body: createLiquidAssetBody,
    response: {
        201: {
            description: 'Financial created successfully',
            content: {
                'application/json': {
                    schema: financialResponse,
                    examples: {
                        stocks: {
                            summary: 'Financial for stock allocation',
                            value: {
                                id: 1,
                                allocationId: 5,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        bonds: {
                            summary: 'Financial for bond allocation',
                            value: {
                                id: 2,
                                allocationId: 12,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
                            }
                        },
                        realEstate: {
                            summary: 'Financial for real estate allocation',
                            value: {
                                id: 3,
                                allocationId: 23,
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
            allocationId: 5
        },
        {
            allocationId: 12
        },
        {
            allocationId: 23
        }
    ]
};

export const updateAssetDocs = {
    description: 'Update an existing financial record',
    tags: ['financials'],
    summary: 'Update financial',
    params: updateLiquidAssetParams,
    body: updateLiquidAssetBody,
    response: {
        200: {
            description: 'Financial updated successfully',
            content: {
                'application/json': {
                    schema: financialResponse,
                    examples: {
                        updateToStocks: {
                            summary: 'Update to stock allocation',
                            value: {
                                id: 1,
                                allocationId: 8,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T14:00:00Z'
                            }
                        },
                        updateToBonds: {
                            summary: 'Update to bond allocation',
                            value: {
                                id: 2,
                                allocationId: 15,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T14:30:00Z'
                            }
                        },
                        updateToRealEstate: {
                            summary: 'Update to real estate allocation',
                            value: {
                                id: 3,
                                allocationId: 42,
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T15:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Financial not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            allocationId: 8
        },
        {
            allocationId: 15
        },
        {
            allocationId: 42
        }
    ]
};

export const deleteAssetDocs = {
    description: 'Delete a financial record',
    tags: ['financials'],
    summary: 'Delete financial',
    params: deleteLiquidAssetParams,
    response: {
        204: {
            description: 'Financial deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Financial not found',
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
                            summary: 'Financial does not exist',
                            value: {
                                error: 'Financial with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid financial ID format'
                            }
                        },
                        alreadyDeleted: {
                            summary: 'Financial already deleted',
                            value: {
                                error: 'Financial record has already been deleted'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getAssetsBySimulationDocs = {
    description: 'Get all financial records for a specific allocation',
    tags: ['financials'],
    summary: 'Get allocation financials',
    querystring: liquidAssetsFromSimulationQuery,
    response: {
        200: {
            description: 'List of financials',
            content: {
                'application/json': {
                    schema: financialsListResponse,
                    examples: {
                        multipleFinancials: {
                            summary: 'Allocation with multiple financial records',
                            value: [
                                {
                                    id: 1,
                                    allocationId: 5,
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    allocationId: 5,
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                },
                                {
                                    id: 3,
                                    allocationId: 5,
                                    createdAt: '2025-09-30T12:00:00Z',
                                    updatedAt: '2025-09-30T12:00:00Z'
                                }
                            ]
                        },
                        singleFinancial: {
                            summary: 'Allocation with single financial record',
                            value: [
                                {
                                    id: 4,
                                    allocationId: 12,
                                    createdAt: '2025-09-30T09:00:00Z',
                                    updatedAt: '2025-09-30T09:00:00Z'
                                }
                            ]
                        },
                        emptyFinancials: {
                            summary: 'Allocation with no financial records',
                            value: []
                        }
                    }
                }
            }
        },
        400: {
            description: 'Invalid allocation ID',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};
