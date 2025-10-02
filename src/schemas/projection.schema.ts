import { z } from 'zod'

const userStatus = z.enum(["ALIVE", "DEAD", "INVALID"]);
export const getProjectionQuery = z.object({
    status: userStatus.optional().default("ALIVE")
})

export const getProjectionParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const yearValueSchema = z.object({
    year: z.number(),
    originalPlan: z.number(),
    currentSituation: z.number()
})

export const idsschema = z.object({
    currentSituation: z.number(),
    originalPlan: z.number()
})

export const getProjectionData = z.array(yearValueSchema)
export const getProjectionResponse = z.object({
    data: getProjectionData,
    ids: idsschema
})

export type GetProjectionQuery = z.infer<typeof getProjectionQuery>
export type GetProjectionParams = z.infer<typeof getProjectionParams>
export type UserStatus = z.infer<typeof userStatus>
export type GetProjectionResponse = z.infer<typeof getProjectionResponse>
