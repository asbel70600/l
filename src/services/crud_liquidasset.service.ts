import { prisma } from '@/config/lib/prisma'
import type { CreateLiquidAssetBody, UpdateLiquidAssetBody } from '@/schemas/liquidasset.schema'
import { type LiquidAsset } from '@/prisma/generated'

class LiquidAssetService {
    async getBySimulationId(simulationId: number): Promise<LiquidAsset[] | null> {
        const liquidAssets = await prisma.liquidAsset.findMany({
            where: {
                simulations: {
                    some: {
                        simulationId: simulationId
                    }
                }
            }
        }).catch(() => null)

        if (!liquidAssets) return null
        return liquidAssets.length > 0 ? liquidAssets : null
    }

    async create(simulationId: number, data: CreateLiquidAssetBody): Promise<LiquidAsset | null> {
        return await prisma.$transaction(async (tx) => {
            // Create the liquid asset
            const asset = await tx.liquidAsset.create({
                data: {
                    name: data.name,
                    value: data.value,
                    date: data.date
                }
            })

            // Create the liquidAsset_simulation relationship
            await tx.liquidAsset_Simulation.create({
                data: {
                    simulationId: simulationId,
                    liquidAssetId: asset.id
                }
            })

            return asset
        }).catch(() => null)
    }

    async update(simulationId: number, assetId: number, data: UpdateLiquidAssetBody): Promise<LiquidAsset | null> {
        return await prisma.$transaction(async (tx) => {
            // Get the original asset
            const original = await tx.liquidAsset.findUnique({
                where: { id: assetId }
            })

            if (!original) return null

            // Create a copy with updated data
            const updated = await tx.liquidAsset.create({
                data: {
                    name: data.name ?? original.name,
                    value: data.value ?? original.value,
                    date: data.date ?? original.date
                }
            })

            // Delete the old relationship
            await tx.liquidAsset_Simulation.delete({
                where: {
                    simulationId_liquidAssetId: {
                        simulationId: simulationId,
                        liquidAssetId: assetId
                    }
                }
            })

            // Create new relationship with the updated asset
            await tx.liquidAsset_Simulation.create({
                data: {
                    simulationId: simulationId,
                    liquidAssetId: updated.id
                }
            })

            return updated
        }).catch(() => null)
    }

    async delete(simulationId: number, assetId: number): Promise<boolean> {
        const deleted = await prisma.liquidAsset_Simulation.delete({
            where: {
                simulationId_liquidAssetId: {
                    simulationId: simulationId,
                    liquidAssetId: assetId
                }
            }
        }).catch(() => null)

        return deleted !== null
    }
}

export const liquidAssetService = new LiquidAssetService()
