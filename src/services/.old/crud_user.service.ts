import { prisma } from '@/config/lib/prisma'
import type { CreateUserInput, UpdateUserInput } from '@/schemas/user.schema'
import type { User } from '@/prisma/generated'

export const userService = {
    async getAll(filters: { limit?: number; offset?: number }): Promise<User[]> {
        const { limit, offset } = filters
        return await prisma.user.findMany({
            take: limit,
            skip: offset
        })
    },

    async getById(id: number): Promise<User | null> {
        return await prisma.user.findUnique({
            where: { id }
        })
    },

    async create(data: CreateUserInput): Promise<User> {
        return await prisma.user.create({ data })
    },

    async update(id: number, data: UpdateUserInput): Promise<User> {
        return await prisma.user.update({
            where: { id },
            data
        })
    },

    async delete(id: number): Promise<User> {
        return await prisma.user.delete({
            where: { id }
        })
    }
}
