import { prisma } from '@/config/lib/prisma'
import { type Insurance } from '@/prisma/generated'
import { type CreateInsuranceBody, type UpdateInsuranceBody } from '@/schemas/insurance.schema'

class InsuranceService {
    async getBySimulationId(simulationId: number): Promise<Insurance[] | null> {
        const insurances = await prisma.insurance.findMany({
            where: {
                simulations: {
                    some: {
                        simulationId: simulationId
                    }
                }
            }
        }).catch(() => null)

        if (!insurances) return null
        return insurances.length > 0 ? insurances : null
    }

    async create(simulationId: number, data: CreateInsuranceBody): Promise<Insurance | null> {
        return await prisma.$transaction(async (tx) => {
            // Create the insurance
            const insurance = await tx.insurance.create({
                data: {
                    name: data.name,
                    type: data.type,
                    premium: data.premium,
                    insured_value: data.insured_value,
                    start_date: data.start_date,
                    end_date: data.end_date
                }
            })

            // Create the insurance_simulation relationship
            await tx.insurance_Simulation.create({
                data: {
                    simulationId: simulationId,
                    insuranceId: insurance.id
                }
            })

            return insurance
        }).catch(() => null)
    }

    async update(simulationId: number, insuranceId: number, data: UpdateInsuranceBody): Promise<Insurance | null> {
        return await prisma.$transaction(async (tx) => {
            // Get the original insurance
            const original = await tx.insurance.findUnique({
                where: { id: insuranceId }
            })

            if (!original) return null

            // Create a copy with updated data
            const updated = await tx.insurance.create({
                data: {
                    name: data.name ?? original.name,
                    type: data.type ?? original.type,
                    premium: data.premium ?? original.premium,
                    insured_value: data.insured_value ?? original.insured_value,
                    start_date: data.start_date ?? original.start_date,
                    end_date: data.end_date !== undefined ? data.end_date : original.end_date
                }
            })

            // Delete the old relationship
            await tx.insurance_Simulation.delete({
                where: {
                    simulationId_insuranceId: {
                        simulationId: simulationId,
                        insuranceId: insuranceId
                    }
                }
            })

            // Create new relationship with the updated insurance
            await tx.insurance_Simulation.create({
                data: {
                    simulationId: simulationId,
                    insuranceId: updated.id
                }
            })

            return updated
        }).catch(() => null)
    }

    async delete(simulationId: number, insuranceId: number): Promise<boolean> {
        const deleted = await prisma.insurance_Simulation.delete({
            where: {
                simulationId_insuranceId: {
                    simulationId: simulationId,
                    insuranceId: insuranceId
                }
            }
        }).catch(() => null)

        return deleted !== null
    }
}

export const insuranceService = new InsuranceService()
