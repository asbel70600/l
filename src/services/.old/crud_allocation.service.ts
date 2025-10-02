// import { prisma } from '@/config/lib/prisma'
// import { type Allocation } from '@/prisma/generated'
// import { type CreateAllocationBody, type DuplicateAllocationBody, type UpdateAllocationBody } from '@/schemas/allocation.schema'
//
// class AllocationService {
//     async getByUserId(userId: number): Promise<Allocation[] | null> {
//         const allocations = await prisma.allocation.findMany({
//             where: {
//                 simulations: {
//                     some: {
//                         simulation: {
//                             userId: userId
//                         }
//                     }
//                 }
//             }
//         }).catch(() => null)
//
//         if (!allocations) return null
//         return allocations.length > 0 ? allocations : null
//     }
//
//     async create(data: CreateAllocationBody): Promise<Allocation | null> {
//         return await prisma.allocation.create({
//             data: data
//         }).catch(() => null)
//     }
//
//     async update(id: number, data: UpdateAllocationBody): Promise<Allocation | null> {
//         return await prisma.allocation.update({
//             where: { id },
//             data: data
//         }).catch(() => null)
//     }
//
//     async delete(id: number): Promise<Allocation | null> {
//         return await prisma.allocation.delete({
//             where: { id }
//         }).catch(() => null)
//     }
//
//     async duplicateWithID(id: number, data: DuplicateAllocationBody): Promise<Allocation | null> {
//         const original = await prisma.allocation.findUnique({
//             where: { id },
//             include: {
//                 financials: true,
//                 realstates: true,
//                 simulations: true
//             }
//         })
//
//         if (!original) return null
//
//         return await prisma.$transaction(async (tx) => {
//             const duplicated = await tx.allocation.create({
//                 data: {
//                     name: data.name,
//                     value: data.value,
//                     startDate: original.startDate
//                 }
//             })
//
//             if (original.financials.length > 0) {
//                 await tx.financial.createMany({
//                     data: original.financials.map((financial) => ({
//                         allocationId: duplicated.id
//                     }))
//                 })
//             }
//
//             if (original.simulations.length > 0) {
//                 await tx.allocation_Simulation.createMany({
//                     data: original.simulations.map((sim) => ({
//                         allocationId: duplicated.id,
//                         simulationId: sim.simulationId
//                     }))
//                 })
//             }
//
//             return duplicated
//         }).catch(() => null)
//     }
// }
//
// export const allocationService = new AllocationService()
