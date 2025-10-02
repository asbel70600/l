import {
    createInsuranceBody,
    updateInsuranceBody,
    updateInsuranceParams,
    deleteInsuranceParams,
    insurancesFromSimulationQuery
} from '../schemas/insurance.schema.js';
import { z } from 'zod';

const insuranceResponse = z.object({
    id: z.number(),
    name: z.string(),
    type: z.enum(['LIFE', 'DISABILITY']),
    premium: z.number(),
    insured_value: z.number(),
    start_date: z.iso.datetime(),
    end_date: z.iso.datetime().nullable(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const insurancesListResponse = z.array(insuranceResponse);

export const createInsuranceDocs = {
    description: 'Create a new insurance policy',
    tags: ['insurances'],
    summary: 'Create insurance',
    body: createInsuranceBody,
    response: {
        201: {
            description: 'Insurance created successfully',
            content: {
                'application/json': {
                    schema: insuranceResponse,
                    examples: {
                        lifeInsurance: {
                            summary: 'Life insurance policy',
                            value: {
                                id: 1,
                                name: 'Whole Life Insurance',
                                type: 'LIFE',
                                premium: 250.00,
                                insured_value: 500000.00,
                                start_date: '2025-01-01T00:00:00Z',
                                end_date: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        disabilityInsurance: {
                            summary: 'Disability insurance policy',
                            value: {
                                id: 2,
                                name: 'Long-term Disability',
                                type: 'DISABILITY',
                                premium: 150.00,
                                insured_value: 100000.00,
                                start_date: '2025-03-01T00:00:00Z',
                                end_date: '2030-03-01T00:00:00Z',
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
                            }
                        },
                        termLifeInsurance: {
                            summary: 'Term life insurance policy',
                            value: {
                                id: 3,
                                name: '20-Year Term Life',
                                type: 'LIFE',
                                premium: 100.50,
                                insured_value: 250000.00,
                                start_date: '2025-06-15T00:00:00Z',
                                end_date: '2045-06-15T00:00:00Z',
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
            name: 'Whole Life Insurance',
            type: 'LIFE',
            premium: 250.00,
            insured_value: 500000.00,
            start_date: '2025-01-01T00:00:00Z'
        },
        {
            name: 'Long-term Disability',
            type: 'DISABILITY',
            premium: 150.00,
            insured_value: 100000.00,
            start_date: '2025-03-01T00:00:00Z',
            end_date: '2030-03-01T00:00:00Z'
        },
        {
            name: '20-Year Term Life',
            type: 'LIFE',
            premium: 100.50,
            insured_value: 250000.00,
            start_date: '2025-06-15T00:00:00Z',
            end_date: '2045-06-15T00:00:00Z'
        }
    ]
};

export const updateInsuranceDocs = {
    description: 'Update an existing insurance policy',
    tags: ['insurances'],
    summary: 'Update insurance',
    params: updateInsuranceParams,
    body: updateInsuranceBody,
    response: {
        200: {
            description: 'Insurance updated successfully',
            content: {
                'application/json': {
                    schema: insuranceResponse,
                    examples: {
                        premiumUpdate: {
                            summary: 'Update premium only',
                            value: {
                                id: 1,
                                name: 'Whole Life Insurance',
                                type: 'LIFE',
                                premium: 275.00,
                                insured_value: 500000.00,
                                start_date: '2025-01-01T00:00:00Z',
                                end_date: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T14:00:00Z'
                            }
                        },
                        coverageUpdate: {
                            summary: 'Update insured value and end date',
                            value: {
                                id: 2,
                                name: 'Long-term Disability',
                                type: 'DISABILITY',
                                premium: 150.00,
                                insured_value: 125000.00,
                                start_date: '2025-03-01T00:00:00Z',
                                end_date: '2035-03-01T00:00:00Z',
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T14:30:00Z'
                            }
                        },
                        nameUpdate: {
                            summary: 'Update name only',
                            value: {
                                id: 3,
                                name: 'Premium Term Life',
                                type: 'LIFE',
                                premium: 100.50,
                                insured_value: 250000.00,
                                start_date: '2025-06-15T00:00:00Z',
                                end_date: '2045-06-15T00:00:00Z',
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T15:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Insurance not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            premium: 275.00
        },
        {
            insured_value: 125000.00,
            end_date: '2035-03-01T00:00:00Z'
        },
        {
            name: 'Premium Term Life'
        }
    ]
};

export const deleteInsuranceDocs = {
    description: 'Delete an insurance policy',
    tags: ['insurances'],
    summary: 'Delete insurance',
    params: deleteInsuranceParams,
    response: {
        204: {
            description: 'Insurance deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Insurance not found',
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
                            summary: 'Insurance does not exist',
                            value: {
                                error: 'Insurance with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid insurance ID format'
                            }
                        },
                        alreadyCancelled: {
                            summary: 'Policy already cancelled',
                            value: {
                                error: 'Insurance policy has already been cancelled'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getInsurancesBySimulationDocs = {
    description: 'Get all insurance policies for a specific user',
    tags: ['insurances'],
    summary: 'Get user insurances',
    querystring: insurancesFromSimulationQuery,
    response: {
        200: {
            description: 'List of insurances',
            content: {
                'application/json': {
                    schema: insurancesListResponse,
                    examples: {
                        multiplePolicies: {
                            summary: 'User with multiple insurance policies',
                            value: [
                                {
                                    id: 1,
                                    name: 'Whole Life Insurance',
                                    type: 'LIFE',
                                    premium: 250.00,
                                    insured_value: 500000.00,
                                    start_date: '2025-01-01T00:00:00Z',
                                    end_date: null,
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    name: 'Long-term Disability',
                                    type: 'DISABILITY',
                                    premium: 150.00,
                                    insured_value: 100000.00,
                                    start_date: '2025-03-01T00:00:00Z',
                                    end_date: '2030-03-01T00:00:00Z',
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                }
                            ]
                        },
                        singlePolicy: {
                            summary: 'User with single insurance policy',
                            value: [
                                {
                                    id: 3,
                                    name: '20-Year Term Life',
                                    type: 'LIFE',
                                    premium: 100.50,
                                    insured_value: 250000.00,
                                    start_date: '2025-06-15T00:00:00Z',
                                    end_date: '2045-06-15T00:00:00Z',
                                    createdAt: '2025-09-30T12:00:00Z',
                                    updatedAt: '2025-09-30T12:00:00Z'
                                }
                            ]
                        },
                        noPolicies: {
                            summary: 'User with no insurance policies',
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
