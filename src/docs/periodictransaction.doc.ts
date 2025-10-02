import {
    createPeriodicTransactionSchema,
    updatePeriodicTransactionSchema,
    updatePeriodicTransactionParams,
    deletePeriodicTransactionSchema,
} from '@/schemas/periodictransaction.chema';
import { z } from 'zod';

const periodicTransactionResponse = z.object({
    id: z.number(),
    transactionId: z.number(),
    frequency: z.enum(['ONE_TIME', 'MONTHLY', 'ANNUAL']),
    start_date: z.iso.datetime(),
    end_date: z.iso.datetime().nullable(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const periodicTransactionsListResponse = z.array(periodicTransactionResponse);

export const createPeriodicTransactionDocs = {
    description: 'Create a new periodic transaction schedule',
    tags: ['periodic-transactions'],
    summary: 'Create periodic transaction',
    body: createPeriodicTransactionSchema,
    response: {
        201: {
            description: 'Periodic transaction created successfully',
            content: {
                'application/json': {
                    schema: periodicTransactionResponse,
                    examples: {
                        monthlyRent: {
                            summary: 'Monthly rent payment',
                            value: {
                                id: 1,
                                transactionId: 42,
                                frequency: 'MONTHLY',
                                start_date: '2025-01-01T00:00:00Z',
                                end_date: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        annualInsurance: {
                            summary: 'Annual insurance premium',
                            value: {
                                id: 2,
                                transactionId: 58,
                                frequency: 'ANNUAL',
                                start_date: '2025-03-15T00:00:00Z',
                                end_date: '2030-03-15T00:00:00Z',
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
                            }
                        },
                        oneTimeBonus: {
                            summary: 'One-time bonus payment',
                            value: {
                                id: 3,
                                transactionId: 73,
                                frequency: 'ONE_TIME',
                                start_date: '2025-12-20T00:00:00Z',
                                end_date: '2025-12-20T00:00:00Z',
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
            transactionId: 42,
            frequency: 'MONTHLY',
            start_date: '2025-01-01T00:00:00Z'
        },
        {
            transactionId: 58,
            frequency: 'ANNUAL',
            start_date: '2025-03-15T00:00:00Z',
            end_date: '2030-03-15T00:00:00Z'
        },
        {
            transactionId: 73,
            frequency: 'ONE_TIME',
            start_date: '2025-12-20T00:00:00Z',
            end_date: '2025-12-20T00:00:00Z'
        }
    ]
};

export const updatePeriodicTransactionDocs = {
    description: 'Update an existing periodic transaction schedule',
    tags: ['periodic-transactions'],
    summary: 'Update periodic transaction',
    params: updatePeriodicTransactionParams,
    body: updatePeriodicTransactionSchema,
    response: {
        200: {
            description: 'Periodic transaction updated successfully',
            content: {
                'application/json': {
                    schema: periodicTransactionResponse,
                    examples: {
                        frequencyChange: {
                            summary: 'Change frequency from monthly to annual',
                            value: {
                                id: 1,
                                transactionId: 42,
                                frequency: 'ANNUAL',
                                start_date: '2025-01-01T00:00:00Z',
                                end_date: null,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T14:00:00Z'
                            }
                        },
                        endDateAdded: {
                            summary: 'Add end date to ongoing schedule',
                            value: {
                                id: 2,
                                transactionId: 58,
                                frequency: 'ANNUAL',
                                start_date: '2025-03-15T00:00:00Z',
                                end_date: '2028-03-15T00:00:00Z',
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T14:30:00Z'
                            }
                        },
                        startDateAdjusted: {
                            summary: 'Adjust start date',
                            value: {
                                id: 3,
                                transactionId: 73,
                                frequency: 'ONE_TIME',
                                start_date: '2025-12-25T00:00:00Z',
                                end_date: '2025-12-25T00:00:00Z',
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T15:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Periodic transaction not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            frequency: 'ANNUAL'
        },
        {
            end_date: '2028-03-15T00:00:00Z'
        },
        {
            start_date: '2025-12-25T00:00:00Z',
            end_date: '2025-12-25T00:00:00Z'
        }
    ]
};

export const deletePeriodicTransactionDocs = {
    description: 'Delete a periodic transaction schedule',
    tags: ['periodic-transactions'],
    summary: 'Delete periodic transaction',
    params: deletePeriodicTransactionSchema,
    response: {
        204: {
            description: 'Periodic transaction deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Periodic transaction not found',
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
                            summary: 'Periodic transaction does not exist',
                            value: {
                                error: 'Periodic transaction with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid periodic transaction ID format'
                            }
                        },
                        alreadyDeleted: {
                            summary: 'Schedule already deleted',
                            value: {
                                error: 'Periodic transaction schedule has already been deleted'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getPeriodicTransactionFromSimulationDocs = {
    description: 'Get all periodic transaction schedules for a specific transaction',
    tags: ['periodic-transactions'],
    summary: 'Get transaction periodic schedules',
    response: {
        200: {
            description: 'List of periodic transactions',
            content: {
                'application/json': {
                    schema: periodicTransactionsListResponse,
                    examples: {
                        multipleSchedules: {
                            summary: 'Transaction with multiple schedules',
                            value: [
                                {
                                    id: 1,
                                    transactionId: 42,
                                    frequency: 'MONTHLY',
                                    start_date: '2025-01-01T00:00:00Z',
                                    end_date: '2025-06-30T00:00:00Z',
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    transactionId: 42,
                                    frequency: 'MONTHLY',
                                    start_date: '2025-07-01T00:00:00Z',
                                    end_date: null,
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                }
                            ]
                        },
                        singleSchedule: {
                            summary: 'Transaction with single schedule',
                            value: [
                                {
                                    id: 3,
                                    transactionId: 58,
                                    frequency: 'ANNUAL',
                                    start_date: '2025-03-15T00:00:00Z',
                                    end_date: '2030-03-15T00:00:00Z',
                                    createdAt: '2025-09-30T12:00:00Z',
                                    updatedAt: '2025-09-30T12:00:00Z'
                                }
                            ]
                        },
                        noSchedules: {
                            summary: 'Transaction with no periodic schedules',
                            value: []
                        }
                    }
                }
            }
        },
        400: {
            description: 'Invalid transaction ID',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};
