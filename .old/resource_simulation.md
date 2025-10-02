# CONTEXT
1. A multi-family office (MFO) needs a tool to monitor client alignment with financial planning, project wealth growth, and record events (transactions, insurance, goals).
2. My project is a fastify project, using prisma
3. The file structure looks like this:
```shell
ls -R src/
./src:
config	   index.ts	   schemas
generated  route_handlers  services

./src/route_handlers:
allocation.ts  periodictransaction.ts  transaction.ts
financial.ts   realstate.ts	       user.ts
insurance.ts   simulation.ts

./src/schemas:
allocation.schema.ts	      realstate.schema.ts
financial.schema.ts	      simulation.schema.ts
insurance.schema.ts	      transaction.schema.ts
periodictransaction.chema.ts  user.schema.ts

./src/services:
crud_allocation.service.ts
crud_financial.service.ts
crud_insurance.service.ts
crud_periodic_transaction.service.ts
crud_realstate.service.ts
crud_simulation.service.ts
crud_transaction.service.ts
crud_user.service.ts
```

3. I have a full resource simulation ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/simulation.ts
```typescript
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { simulationService } from '@/services/crud_simulation.service'
import {
    type UpdateSimulationBody,
    type UpdateSimulationParams,
    type DeleteSimulationParams,
    type GetSimulationsFromUserQuery,
    type DuplicateSimulationParams,
} from '@/schemas/simulation.schema'

import type { Simulation } from '@/prisma/generated'
import { createSimulationDocs, deleteSimulationDocs, getSimulationsByUserDocs, updateSimulationDocs } from 'docs/simulation.doc'

type FromUser = { Querystring: GetSimulationsFromUserQuery, Reply: Simulation[] | null }
type Edit = { Params: UpdateSimulationParams, Body: UpdateSimulationBody, Reply: Simulation | null }
type Delete = { Params: DeleteSimulationParams, Reply: void | null }
type Duplicate = { Params: DuplicateSimulationParams, Reply: Simulation | null }

export default async function simulationRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '',
        { schema: getSimulationsByUserDocs },
        async (request) => {
            return await simulationService.getAllByUserId(request.query.userId)
        }
    )

    server.post<Duplicate>(
        '/:id/duplicate',
        { schema: createSimulationDocs },
        async (request) => {
            return await simulationService.duplicateWithID(request.params.id)
        }
    )

    server.put<Edit>(
        '/:id',
        { schema: updateSimulationDocs },
        async (request) => {
            return await simulationService.update(request.params.id, request.body)
        }
    )

    server.delete<Delete>(
        '/:id',
        { schema: deleteSimulationDocs },
        async (request, reply) => {
            const result = await simulationService.delete(request.params.id)
            if (!result) {
                return reply.code(404).send({ message: 'Simulation not found' })
            }
            return reply.code(204).send()
        }
    )
}
```

@file src/schemas/simulation.schema.ts
```typescript
import { z } from 'zod'

//////////////////////////////////////////////////////////////////
// creation and update schema
//////////////////////////////////////////////////////////////////

// simulations POST
export const createSimulationBody = z.object({
    name: z.string().min(1, "Name is required"),
    start_date: z.iso.datetime().optional().default(new Date().toISOString()),
    userId: z.number().int().positive("User ID must be positive"),
    parentId: z.number().int().positive("Parent ID must be positive").optional()
})

// simulations/:id PUT
export const updateSimulationBody = createSimulationBody.partial()
export const updateSimulationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/:id DELETE
export const deleteSimulationParam = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/:id/duplicate GET
export const duplicateSimulationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

// simulations/user/:id GET
export const getSimulationsFromUserQuery = z.object({
    userId: z.number().int().min(1, "User ID must be a positive integer")
})

export type CreateSimulationBody = z.infer<typeof createSimulationBody>

export type UpdateSimulationParams = z.infer<typeof updateSimulationParams>
export type UpdateSimulationBody = z.infer<typeof updateSimulationBody>

export type DeleteSimulationParams = z.infer<typeof deleteSimulationParam>

export type DuplicateSimulationParams = z.infer<typeof duplicateSimulationParams>

export type GetSimulationsFromUserQuery = z.infer<typeof getSimulationsFromUserQuery>
```

my database is written in the prisma.schema file:
@file prisma/prisma.schema
```prisma
generator client {
    provider = "prisma-client-js"
    output   = "../src/generated/client"
}

datasource db {
    provider = "postgresql"
    url      = env("DATABASE_URL")
}

enum SimulationType {
    SAVE
    LEGACY
}

enum TransactionType {
    INCOME
    EXPENSE
}

enum Frequency {
    ONE_TIME
    MONTHLY
    ANNUAL
}

enum InsuranceType {
    LIFE
    DISABILITY
}

// ---------- MODELS ----------
model User {
    name       String
    birth_date DateTime

    // reloations
    simulations Simulation[]
    id          Int          @id @default(autoincrement())
}

model Simulation {
    name       String
    start_date DateTime       @default(now())
    type       SimulationType

    parentId Int?
    userId   Int

    // Relations
    parent       Simulation?              @relation("SimulationVersions", fields: [parentId], references: [id])
    children     Simulation[]             @relation("SimulationVersions")
    user         User                     @relation(fields: [userId], references: [id], onDelete: Cascade)
    allocations  Allocation_Simulation[]
    transactions Transaction_Simulation[]
    insurances   Insurance_Simulation[]
    id           Int                      @id @default(autoincrement())
}

model Allocation {
    name      String
    value     Decimal  @db.Decimal(15, 2)
    startDate DateTime @default(now())

    // Relations
    financials  Financial[]
    realstates  RealState[]
    simulations Allocation_Simulation[]
    id          Int                     @id @default(autoincrement())
}

model Financial {
    allocationId Int

    allocation Allocation @relation(fields: [allocationId], references: [id], onDelete: Cascade)
    id         Int        @id @default(autoincrement())
}

// (totla value - downPayment)*(interest/100) /installments
// beteween startDate and startDate + installments*months
model RealState {
    id           Int @id @default(autoincrement())
    allocationId Int
    financingId  Int @unique

    allocation Allocation @relation(fields: [allocationId], references: [id], onDelete: Cascade)
    Financing  Financing?
}

model Financing {
    id          Int     @id @default(autoincrement())
    totalValue  Decimal @db.Decimal(15, 2)
    realStateId Int     @unique

    installments Int
    interest     Decimal    @db.Decimal(15, 2)
    downPayment  Decimal    @db.Decimal(15, 2)
    RealState    RealState? @relation(fields: [realStateId], references: [id], onDelete: Cascade)
}

model Transaction {
    type       TransactionType
    value      Decimal         @db.Decimal(15, 2)
    created_at DateTime        @default(now())

    periodic    PeriodicTransaction?
    simulations Transaction_Simulation[]
    id          Int                      @id @default(autoincrement())
}

model PeriodicTransaction {
    id            Int       @id @default(autoincrement())
    frequency     Frequency
    start_date    DateTime
    end_date      DateTime? // Made optional since end_date might not always be set
    transactionId Int       @unique // Added @unique for one-to-one relationship

    transaction Transaction @relation(fields: [transactionId], references: [id], onDelete: Cascade)
}

model Insurance {
    name          String
    type          InsuranceType
    premium       Decimal       @db.Decimal(15, 2)
    insured_value Decimal       @db.Decimal(15, 2)

    start_date DateTime

    end_date DateTime?

    simulations Insurance_Simulation[]
    id          Int                    @id @default(autoincrement())
}

// ---------- MANY-TO-MANY JOIN TABLES ----------
// ---------- MANY-TO-MANY JOIN TABLES ----------
// ---------- MANY-TO-MANY JOIN TABLES ----------
model Insurance_Simulation {
    simulation   Simulation @relation(fields: [simulationId], references: [id], onDelete: Cascade)
    simulationId Int
    insurance    Insurance  @relation(fields: [insuranceId], references: [id], onDelete: Cascade)
    insuranceId  Int

    @@id([simulationId, insuranceId])
}

model Transaction_Simulation {
    simulation    Simulation  @relation(fields: [simulationId], references: [id], onDelete: Cascade)
    simulationId  Int
    transaction   Transaction @relation(fields: [transactionId], references: [id], onDelete: Cascade)
    transactionId Int

    @@id([simulationId, transactionId])
}

model Allocation_Simulation {
    simulation   Simulation @relation(fields: [simulationId], references: [id], onDelete: Cascade)
    simulationId Int
    allocation   Allocation @relation(fields: [allocationId], references: [id], onDelete: Cascade)
    allocationId Int

    @@id([simulationId, allocationId])
}
```

# Task: simulation

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/simulation.service.ts:
```typescript
import { prisma } from '@/config/lib/prisma.js'
import type { CreateSimulationBody, UpdateSimulationBody } from '@/schemas/simulation.schema.js'
import type { Simulation, SimulationType } from '@/prisma/generated'

export const simulationService = {
    async getAll(): Promise<Simulation[]> {
        return await prisma.simulation.findMany({}) ?? []
    },

    async getById(id: number): Promise<Simulation | null> {
        return await prisma.simulation.findUnique({
            where: { id }
        })
    },

    async create(data: CreateSimulationBody): Promise<Simulation | null> {
        return await prisma.simulation.create({
            data: {
                name: data.name,
                start_date: data.start_date,
                type: 'SAVE' as SimulationType,
                userId: data.userId,
                ...(data.parentId {{{{service}}}}{{{{service}}}} { parentId: data.parentId })
            }
        }).catch(() => null)
    },

    async update(id: number, data: UpdateSimulationBody): Promise<Simulation | null> {
        const updateData: any = {}

        if (data.name !== undefined) updateData.name = data.name
        if (data.start_date !== undefined) updateData.start_date = data.start_date
        if (data.userId !== undefined) updateData.userId = data.userId
        if (data.parentId !== undefined) updateData.parentId = data.parentId

        return await prisma.simulation.update({
            where: { id },
            data: updateData
        }).catch(() => null)
    },

    async delete(id: number): Promise<Simulation | null> {
        return await prisma.simulation.delete({
            where: { id }
        }).catch(() => null)
    },

    async getAllByUserId(userId: number): Promise<Simulation[]> {
        return await prisma.simulation.findMany({
            where: { userId },
            orderBy: { start_date: 'desc' }
        }).catch(() => [])
    },

    async duplicateWithID(id: number): Promise<Simulation | null> {
        const originalSimulation = await prisma.simulation.findUnique({
            where: { id },
            include: {
                allocations: true,
                transactions: true,
                insurances: true
            }
        })

        if (!originalSimulation) {
            return null
        }

        return await prisma.$transaction(async (tx) => {
            const duplicatedSimulation = await tx.simulation.create({
                data: {
                    name: `Copy of ${originalSimulation.name}`,
                    start_date: originalSimulation.start_date,
                    type: originalSimulation.type,
                    userId: originalSimulation.userId,
                    parentId: originalSimulation.id,
                }
            })

            if (originalSimulation.allocations.length > 0) {
                await tx.allocation_Simulation.createMany({
                    data: originalSimulation.allocations.map((allocation) => ({
                        simulationId: duplicatedSimulation.id,
                        allocationId: allocation.allocationId
                    }))
                })
            }

            if (originalSimulation.transactions.length > 0) {
                await tx.transaction_Simulation.createMany({
                    data: originalSimulation.transactions.map((transaction) => ({
                        simulationId: duplicatedSimulation.id,
                        transactionId: transaction.transactionId
                    }))
                })
            }

            if (originalSimulation.insurances.length > 0) {
                await tx.insurance_Simulation.createMany({
                    data: originalSimulation.insurances.map((insurance) => ({
                        simulationId: duplicatedSimulation.id,
                        insuranceId: insurance.insuranceId
                    }))
                })
            }

            return duplicatedSimulation
        }).catch(() => null)
    }
}
```
