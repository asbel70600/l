import {
    createUserSchema,
    updateUserSchema,
    getUserSchema,
    userResponseSchema
} from '../schemas/user.schema.js';
import { z } from 'zod';

const usersListResponse = z.array(userResponseSchema);

export const createUserDocs = {
    description: 'Create a new user',
    tags: ['users'],
    summary: 'Create user',
    body: createUserSchema,
    response: {
        201: {
            description: 'User created successfully',
            content: {
                'application/json': {
                    schema: userResponseSchema,
                    examples: {
                        youngProfessional: {
                            summary: 'Young professional user',
                            value: {
                                id: 1,
                                name: 'John Smith',
                                alive: true,
                                disability: false,
                                birth_date: '1995-03-15T00:00:00Z'
                            }
                        },
                        retirementPlanner: {
                            summary: 'User planning retirement',
                            value: {
                                id: 2,
                                name: 'Mary Johnson',
                                alive: true,
                                disability: false,
                                birth_date: '1970-08-22T00:00:00Z'
                            }
                        },
                        disabledUser: {
                            summary: 'User with disability status',
                            value: {
                                id: 3,
                                name: 'Robert Williams',
                                alive: true,
                                disability: true,
                                birth_date: '1985-11-10T00:00:00Z'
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
            name: 'John Smith',
            birth_date: '1995-03-15T00:00:00Z'
        },
        {
            name: 'Mary Johnson',
            birth_date: '1970-08-22T00:00:00Z'
        },
        {
            name: 'Robert Williams',
            birth_date: '1985-11-10T00:00:00Z'
        }
    ]
};

export const updateUserDocs = {
    description: 'Update an existing user',
    tags: ['users'],
    summary: 'Update user',
    params: getUserSchema,
    body: updateUserSchema,
    response: {
        200: {
            description: 'User updated successfully',
            content: {
                'application/json': {
                    schema: userResponseSchema,
                    examples: {
                        nameUpdate: {
                            summary: 'Update user name',
                            value: {
                                id: 1,
                                name: 'John Michael Smith',
                                alive: true,
                                disability: false,
                                birth_date: '1995-03-15T00:00:00Z'
                            }
                        },
                        birthDateCorrection: {
                            summary: 'Correct birth date',
                            value: {
                                id: 2,
                                name: 'Mary Johnson',
                                alive: true,
                                disability: false,
                                birth_date: '1970-08-23T00:00:00Z'
                            }
                        },
                        fullUpdate: {
                            summary: 'Update multiple fields',
                            value: {
                                id: 3,
                                name: 'Robert James Williams',
                                alive: true,
                                disability: true,
                                birth_date: '1985-11-11T00:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'User not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    },
    examples: [
        {
            name: 'John Michael Smith'
        },
        {
            birth_date: '1970-08-23T00:00:00Z'
        },
        {
            name: 'Robert James Williams',
            birth_date: '1985-11-11T00:00:00Z'
        }
    ]
};

export const getUserDocs = {
    description: 'Get a user by ID',
    tags: ['users'],
    summary: 'Get user',
    params: getUserSchema,
    response: {
        200: {
            description: 'User retrieved successfully',
            content: {
                'application/json': {
                    schema: userResponseSchema,
                    examples: {
                        activeUser: {
                            summary: 'Active user without disability',
                            value: {
                                id: 1,
                                name: 'John Smith',
                                alive: true,
                                disability: false,
                                birth_date: '1995-03-15T00:00:00Z'
                            }
                        },
                        disabledUser: {
                            summary: 'User with disability',
                            value: {
                                id: 2,
                                name: 'Mary Johnson',
                                alive: true,
                                disability: true,
                                birth_date: '1970-08-22T00:00:00Z'
                            }
                        },
                        deceasedUser: {
                            summary: 'Deceased user record',
                            value: {
                                id: 3,
                                name: 'Robert Williams',
                                alive: false,
                                disability: false,
                                birth_date: '1950-05-10T00:00:00Z'
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'User not found',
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
                            summary: 'User does not exist',
                            value: {
                                error: 'User with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid user ID format'
                            }
                        },
                        deletedUser: {
                            summary: 'User has been deleted',
                            value: {
                                error: 'User account has been deleted'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const deleteUserDocs = {
    description: 'Delete a user',
    tags: ['users'],
    summary: 'Delete user',
    params: getUserSchema,
    response: {
        204: {
            description: 'User deleted successfully',
            type: 'null'
        },
        404: {
            description: 'User not found',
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
                            summary: 'User does not exist',
                            value: {
                                error: 'User with id 999 not found'
                            }
                        },
                        invalidId: {
                            summary: 'Invalid ID format',
                            value: {
                                error: 'Invalid user ID format'
                            }
                        },
                        hasActiveSimulations: {
                            summary: 'Cannot delete user with active simulations',
                            value: {
                                error: 'Cannot delete user with active simulations'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getAllUsersDocs = {
    description: 'Get all users',
    tags: ['users'],
    summary: 'Get all users',
    response: {
        200: {
            description: 'List of users',
            content: {
                'application/json': {
                    schema: usersListResponse,
                    examples: {
                        multipleUsers: {
                            summary: 'Multiple users in system',
                            value: [
                                {
                                    id: 1,
                                    name: 'John Smith',
                                    alive: true,
                                    disability: false,
                                    birth_date: '1995-03-15T00:00:00Z'
                                },
                                {
                                    id: 2,
                                    name: 'Mary Johnson',
                                    alive: true,
                                    disability: true,
                                    birth_date: '1970-08-22T00:00:00Z'
                                },
                                {
                                    id: 3,
                                    name: 'Robert Williams',
                                    alive: false,
                                    disability: false,
                                    birth_date: '1950-05-10T00:00:00Z'
                                }
                            ]
                        },
                        singleUser: {
                            summary: 'Single user in system',
                            value: [
                                {
                                    id: 1,
                                    name: 'Jane Doe',
                                    alive: true,
                                    disability: false,
                                    birth_date: '1990-01-01T00:00:00Z'
                                }
                            ]
                        },
                        noUsers: {
                            summary: 'No users in system',
                            value: []
                        }
                    }
                }
            }
        }
    }
};
