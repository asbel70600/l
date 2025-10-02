// import type { FastifyInstance } from 'fastify'
// import { prisma } from '@/config/lib/prisma.ts'
// import { userService } from '@/services/crud_user.service.ts'
// import { createUserSchema, getUserSchema } from '../schemas/user.schema.ts'
//
// export default async function userRoutes(fastify: FastifyInstance) {
//     type GET = { Body: typeof createUserSchema, Response: typeof createUserSchema }
//     type POST = Awaited<ReturnType<typeof prisma.user.create>>
//     type PUT = Awaited<ReturnType<typeof prisma.user.findMany>>
//
//     fastify.get<GET>('/:id', {
//         schema: { body: createUserSchema }
//     }, async (request, reply) => {
//         // const user = await prisma.user.create({ data: request.body })
//         const user = userService.create(request.body)
//
//         // if (!user) return reply.code(404).send({ message: 'User not found' })
//         // return user
//     })
//
//
//     fastify.get('/', async () => {
//         return await prisma.user.findMany()
//     })
//
//     fastify.post('/', {
//         schema: { body: createUserSchema }
//     }, async (request) => {
//         return await prisma.user.create({ data: request.body })
//     })
// }
//
//
// // fastify.get('/:id', {
// //     schema: { params: userParamsSchema }
// // }, async (request, reply) => {
// //     const user = await prisma.user.findUnique({
// //         where: { id: request.params.id }
// //     })
// //     if (!user) return reply.code(404).send({ message: 'User not found' })
// //     return user
// // })
// //
