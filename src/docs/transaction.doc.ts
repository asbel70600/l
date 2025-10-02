import {
    createTransactionBodySchema,
    updateTransactionBodySchema,
    updateTransactionParamsSchema,
    deleteTransactionParamsSchema,
    getTransactionsQuerySchema
} from '@/schemas/transaction.schema';
import { z } from 'zod';

const transactionResponse = z.object({
    id: z.number(),
    type: z.enum(['INCOME', 'EXPENSE']),
    value: z.number(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime()
});

const transactionsListResponse = z.array(transactionResponse);

export const createTransactionDocs = {
    description: 'Create a new transaction',
    tags: ['transactions'],
    summary: 'Create transaction',
    body: createTransactionBodySchema,
    response: {
        201: {
            description: 'Transaction created successfully',
            content: {
                'application/json': {
                    schema: transactionResponse,
                    examples: {
                        salary: {
                            summary: 'Monthly salary income',
                            value: {
                                id: 1,
                                type: 'INCOME',
                                value: 5000.00,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T10:00:00Z'
                            }
                        },
                        rent: {
                            summary: 'Monthly rent expense',
                            value: {
                                id: 2,
                                type: 'EXPENSE',
                                value: 1500.00,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T11:00:00Z'
                            }
                        },
                        bonus: {
                            summary: 'Annual bonus income',
                            value: {
                                id: 3,
                                type: 'INCOME',
                                value: 10000.00,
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
            type: 'INCOME',
            value: 5000.00
        },
        {
            type: 'EXPENSE',
            value: 1500.00
        },
        {
            type: 'INCOME',
            value: 10000.00
        }
    ]
};

export const updateTransactionDocs = {
    description: 'Update an existing transaction',
    tags: ['transactions'],
    summary: 'Update transaction',
    params: updateTransactionParamsSchema,
    body: updateTransactionBodySchema,
    response: {
        200: {
            description: 'Transaction updated successfully',
            content: {
                'application/json': {
                    schema: transactionResponse,
                    examples: {
                        salaryIncrease: {
                            summary: 'Update salary amount',
                            value: {
                                id: 1,
                                type: 'INCOME',
                                value: 5500.00,
                                createdAt: '2025-09-30T10:00:00Z',
                                updatedAt: '2025-09-30T14:00:00Z'
                            }
                        },
                        rentIncrease: {
                            summary: 'Update rent expense',
                            value: {
                                id: 2,
                                type: 'EXPENSE',
                                value: 1650.00,
                                createdAt: '2025-09-30T11:00:00Z',
                                updatedAt: '2025-09-30T14:30:00Z'
                            }
                        },
                        typeCorrection: {
                            summary: 'Correct transaction type',
                            value: {
                                id: 3,
                                type: 'EXPENSE',
                                value: 10000.00,
                                createdAt: '2025-09-30T12:00:00Z',
                                updatedAt: '2025-09-30T15:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Transaction not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            value: 5500.00
        },
        {
            value: 1650.00
        },
        {
            type: 'EXPENSE'
        }
    ]
};

export const deleteTransactionDocs = {
    description: 'Delete a transaction',
    tags: ['transactions'],
    summary: 'Delete transaction',
    params: deleteTransactionParamsSchema,
    response: {
        204: {
            description: 'Transaction deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Transaction not found',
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
                            summary: 'Transaction does not exist',
                            value: {
                                error: 'Transaction with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid transaction ID format'
                            }
                        },
                        hasPeriodicSchedule: {
                            summary: 'Cannot delete transaction with periodic schedules',
                            value: {
                                error: 'Cannot delete transaction with active periodic schedules'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getTransactionsFromSimulationDocs = {
    description: 'Get all transactions for a specific user',
    tags: ['transactions'],
    summary: 'Get user transactions',
    querystring: getTransactionsQuerySchema,
    response: {
        200: {
            description: 'List of transactions',
            content: {
                'application/json': {
                    schema: transactionsListResponse,
                    examples: {
                        mixedTransactions: {
                            summary: 'User with income and expenses',
                            value: [
                                {
                                    id: 1,
                                    type: 'INCOME',
                                    value: 5000.00,
                                    createdAt: '2025-09-30T10:00:00Z',
                                    updatedAt: '2025-09-30T10:00:00Z'
                                },
                                {
                                    id: 2,
                                    type: 'EXPENSE',
                                    value: 1500.00,
                                    createdAt: '2025-09-30T11:00:00Z',
                                    updatedAt: '2025-09-30T11:00:00Z'
                                },
                                {
                                    id: 3,
                                    type: 'EXPENSE',
                                    value: 800.00,
                                    createdAt: '2025-09-30T12:00:00Z',
                                    updatedAt: '2025-09-30T12:00:00Z'
                                }
                            ]
                        },
                        incomeOnly: {
                            summary: 'User with only income transactions',
                            value: [
                                {
                                    id: 4,
                                    type: 'INCOME',
                                    value: 6000.00,
                                    createdAt: '2025-09-30T13:00:00Z',
                                    updatedAt: '2025-09-30T13:00:00Z'
                                },
                                {
                                    id: 5,
                                    type: 'INCOME',
                                    value: 2000.00,
                                    createdAt: '2025-09-30T14:00:00Z',
                                    updatedAt: '2025-09-30T14:00:00Z'
                                }
                            ]
                        },
                        noTransactions: {
                            summary: 'User with no transactions',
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
