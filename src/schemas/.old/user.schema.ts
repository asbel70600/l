import { z } from 'zod'

export const createUserSchema = z.object({
    name: z.string().min(1, "Name is required"),
    birth_date: z.iso.datetime("Invalid datetime format"),
})

export const updateUserSchema = createUserSchema.partial()

export const getUserSchema = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const userResponseSchema = z.object({
    id: z.number(),
    name: z.string(),
    alive: z.boolean(),
    disability: z.boolean(),
    birth_date: z.iso.datetime(),
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type UserParams = z.infer<typeof getUserSchema>
export type UserResponse = z.infer<typeof userResponseSchema>
