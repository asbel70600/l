import {
    createPropertyBody,
    updatePropertyBody,
    updatePropertyParams,
    deletePropertyParams,
    propertiesFromSimulationQuery
} from '../schemas/property.schema.js';
import { z } from 'zod';

const propertyFinancingResponse = z.object({
    id: z.number(),
    totalValue: z.number(),
    installments: z.number(),
    interest: z.number(),
    downPayment: z.number()
});

const propertyResponse = z.object({
    id: z.number(),
    name: z.string(),
    value: z.number(),
    date: z.iso.datetime(),
    financingId: z.number().nullable(),
    financing: propertyFinancingResponse.nullable()
});

const propertiesListResponse = z.array(propertyResponse);

export const createPropertyDocs = {
    description: 'Create a new property with optional financing',
    tags: ['properties'],
    summary: 'Create property',
    body: createPropertyBody,
    response: {
        201: {
            description: 'Property created successfully',
            content: {
                'application/json': {
                    schema: propertyResponse,
                    examples: {
                        withFinancing: {
                            summary: 'Property with financing',
                            value: {
                                id: 1,
                                name: "Downtown Apartment",
                                value: 250000.00,
                                date: '2025-09-30T10:00:00Z',
                                financingId: 1,
                                financing: {
                                    id: 1,
                                    totalValue: 250000.00,
                                    installments: 360,
                                    interest: 4.25,
                                    downPayment: 50000.00
                                }
                            }
                        },
                        withoutFinancing: {
                            summary: 'Property without financing (paid in full)',
                            value: {
                                id: 2,
                                name: "Beachfront Condo",
                                value: 180000.00,
                                date: '2025-09-30T11:00:00Z',
                                financingId: null,
                                financing: null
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
    }
};

export const updatePropertyDocs = {
    description: 'Update an existing property and/or its financing',
    tags: ['properties'],
    summary: 'Update property',
    params: updatePropertyParams,
    body: updatePropertyBody,
    response: {
        200: {
            description: 'Property updated successfully',
            content: {
                'application/json': {
                    schema: propertyResponse,
                    examples: {
                        updateFinancing: {
                            summary: 'Update financing terms',
                            value: {
                                id: 1,
                                name: "Downtown Apartment",
                                value: 250000.00,
                                date: '2025-09-30T10:00:00Z',
                                financingId: 1,
                                financing: {
                                    id: 1,
                                    totalValue: 250000.00,
                                    installments: 300,
                                    interest: 3.50,
                                    downPayment: 50000.00
                                }
                            }
                        },
                        updateProperty: {
                            summary: 'Update property details',
                            value: {
                                id: 1,
                                name: "Downtown Luxury Apartment",
                                value: 275000.00,
                                date: '2025-09-30T10:00:00Z',
                                financingId: 1,
                                financing: {
                                    id: 1,
                                    totalValue: 250000.00,
                                    installments: 360,
                                    interest: 4.25,
                                    downPayment: 50000.00
                                }
                            }
                        }
                    }
                }
            }
        },
        404: {
            description: 'Property not found',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};

export const deletePropertyDocs = {
    description: 'Delete a property',
    tags: ['properties'],
    summary: 'Delete property',
    params: deletePropertyParams,
    response: {
        204: {
            description: 'Property deleted successfully',
            type: 'null'
        },
        404: {
            description: 'Property not found',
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
                            summary: 'Property does not exist',
                            value: {
                                error: 'Property with id 999 not found'
                            }
                        }
                    }
                }
            }
        }
    }
};

export const getPropertiesByUserDocs = {
    description: 'Get all properties for a specific user',
    tags: ['properties'],
    summary: 'Get user properties',
    querystring: propertiesFromSimulationQuery,
    response: {
        200: {
            description: 'List of properties',
            content: {
                'application/json': {
                    schema: propertiesListResponse,
                    examples: {
                        multipleProperties: {
                            summary: 'User with multiple properties',
                            value: [
                                {
                                    id: 1,
                                    name: "Downtown Apartment",
                                    value: 250000.00,
                                    date: '2025-09-30T10:00:00Z',
                                    financingId: 1,
                                    financing: {
                                        id: 1,
                                        totalValue: 250000.00,
                                        installments: 360,
                                        interest: 4.25,
                                        downPayment: 50000.00
                                    }
                                },
                                {
                                    id: 2,
                                    name: "Vacation Home",
                                    value: 180000.00,
                                    date: '2025-09-30T11:00:00Z',
                                    financingId: null,
                                    financing: null
                                }
                            ]
                        },
                        noProperties: {
                            summary: 'User with no properties',
                            value: []
                        }
                    }
                }
            }
        },
        404: {
            description: 'No properties found for user',
            type: 'object',
            properties: {
                error: { type: 'string' }
            }
        }
    }
};
