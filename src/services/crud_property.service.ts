import { prisma } from '@/config/lib/prisma'
import type { CreatePropertyBody, UpdatePropertyBody } from '@/schemas/property.schema'
import type { Property } from '@/prisma/generated'

class PropertyService {
    /**
     * Return properties linked to a simulation (so callers can request by simulation)
     */
    async getBySimulationId(simulationId: number): Promise<Property[] | null> {
        const properties = await prisma.property.findMany({
            where: {
                simulations: {
                    some: {
                        simulationId
                    }
                }
            },
            include: {
                financing: true
            }
        }).catch(() => null)

        if (!properties) return null
        return properties.length > 0 ? properties : null
    }

    /**
     * Create financing (if provided) -> create property -> link to simulation
     */
    async create(data: CreatePropertyBody): Promise<Property | null> {
        const { simulationId, financing, ...propData } = data

        try {
            return await prisma.$transaction(async (tx) => {
                let financingId: number | null = null
                if (financing) {
                    const fin = await tx.propertyFinancing.create({ data: financing })
                    financingId = fin.id
                }

                const property = await tx.property.create({
                    data: {
                        name: propData.name,
                        value: propData.value,
                        date: propData.date,
                        financingId
                    },
                    include: { financing: true }
                })

                await tx.property_Simulation.create({
                    data: {
                        simulationId,
                        propertyId: property.id
                    }
                })

                return property
            })
        } catch {
            return null
        }
    }

    /**
     * Update scoped to a simulation:
     * - verify link (simulationId + propertyId)
     * - clone original property (and financing if present)
     * - apply updates to clone (if financing included create/clone accordingly)
     * - delete old property_Simulation link for this simulation
     * - create new property_Simulation link to cloned property
     */
    async update(id: number, data: UpdatePropertyBody): Promise<Property | null> {
        const { simulationId, financing: newFinancing, ...updateFields } = data

        try {
            return await prisma.$transaction(async (tx) => {
                // verify link exists
                const existingLink = await tx.property_Simulation.findUnique({
                    where: {
                        simulationId_propertyId: {
                            simulationId,
                            propertyId: id
                        }
                    }
                })
                if (!existingLink) return null

                // load original with financing
                const original = await tx.property.findUnique({
                    where: { id },
                    include: { financing: true }
                })
                if (!original) return null

                // Clone financing if exists (we want cloned copy)
                let newFinancingId: number | null = null
                if (newFinancing) {
                    // If user provided financing in update, create a new financing with those values
                    const fin = await tx.propertyFinancing.create({ data: newFinancing })
                    newFinancingId = fin.id
                } else if (original.financing) {
                    // No new financing provided — clone existing financing row to preserve history
                    const fin = await tx.propertyFinancing.create({
                        data: {
                            totalValue: original.financing.totalValue,
                            installments: original.financing.installments,
                            interest: original.financing.interest,
                            downPayment: original.financing.downPayment
                        }
                    })
                    newFinancingId = fin.id
                }

                // Create cloned property with updated values (fall back to original values)
                const cloned = await tx.property.create({
                    data: {
                        name: updateFields.name ?? original.name,
                        value: updateFields.value ?? original.value,
                        date: updateFields.date ?? original.date,
                        financingId: newFinancingId
                    },
                    include: { financing: true }
                })

                // Remove old simulation link (so original no longer points to this simulation)
                await tx.property_Simulation.delete({
                    where: {
                        simulationId_propertyId: {
                            simulationId,
                            propertyId: id
                        }
                    }
                })

                // Link cloned property to simulation
                await tx.property_Simulation.create({
                    data: {
                        simulationId,
                        propertyId: cloned.id
                    }
                })

                return cloned
            })
        } catch {
            return null
        }
    }

    /**
     * Delete only the property<->simulation join row so the property remains for other sims
     */
    async delete(id: number, simulationId: number): Promise<boolean | null> {
        try {
            await prisma.property_Simulation.delete({
                where: {
                    simulationId_propertyId: {
                        propertyId: id,
                        simulationId
                    }
                }
            })
            return true
        } catch {
            return null
        }
    }
}

export const propertyService = new PropertyService()

