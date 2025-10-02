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

3. I have a full resource realstate ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/realstate.ts
```typescript
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { realStateService } from '@/services/crud_realstate.service'
import {
    type RealStatesFromAllocationQuery,
    type CreateRealStateBody,
    type UpdateRealStateBody,
    type UpdateRealStateParams,
    type DeleteRealStateParams
} from '@/schemas/realstate.schema'
import type { RealState } from '@/prisma/generated'
import { createRealStateDocs, deleteRealStateDocs, getRealStatesByAllocationDocs, updateRealStateDocs } from 'docs/realstate.doc'

type FromAllocation = { Querystring: RealStatesFromAllocationQuery, Reply: RealState[] }
type Create = { Body: CreateRealStateBody, Reply: RealState }
type Update = { Params: UpdateRealStateParams, Body: UpdateRealStateBody, Reply: RealState }
type Delete = { Params: DeleteRealStateParams, Reply: RealState }


export default async function realStateRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromAllocation>(
        '/',
        { schema: getRealStatesByAllocationDocs },
        async (request, reply) => {
            const result = await realStateService.getByAllocationId(request.query.allocationId)
            if (!result) return reply.code(404)
            return result
        })

    server.post<Create>(
        '/',
        { schema: createRealStateDocs },
        async (request) => {
            return await realStateService.create(request.body)
        })

    server.put<Update>(
        '/:id',
        { schema: updateRealStateDocs },
        async (request, reply) => {
            try {
                return await realStateService.update(request.params.id, request.body)
            } catch {
                return reply.code(404)
            }
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteRealStateDocs },
        async (request, reply) => {
            try {
                return await realStateService.delete(request.params.id)
            } catch {
                return reply.code(404)
            }
        })
}
```

@file src/schemas/realstate.schema.ts
```typescript
import { z } from 'zod'

export const createRealStateBody = z.object({
    allocationId: z.number().int().positive("Allocation ID must be positive"),
    installations: z.number().int().positive("Number of installations must be positive"),
    interest: z.number().positive("Interest rate must be positive").multipleOf(0.01),
    down_payment: z.number().nonnegative("Down payment cannot be negative").multipleOf(0.01)
})

export const updateRealStateBody = createRealStateBody.partial()

export const updateRealStateParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteRealStateParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const realStatesFromAllocationQuery = z.object({
    allocationId: z.string().transform((val) => parseInt(val, 10))
})

export type RealStatesFromAllocationQuery = z.infer<typeof realStatesFromAllocationQuery>

export type CreateRealStateBody = z.infer<typeof createRealStateBody>

export type UpdateRealStateBody = z.infer<typeof updateRealStateBody>
export type UpdateRealStateParams = z.infer<typeof updateRealStateParams>

export type DeleteRealStateParams = z.infer<typeof deleteRealStateParams>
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

# Task: realstate

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/realstate.service.ts:
```typescript
import { prisma } from '@/config/lib/prisma'
import type { CreateRealStateBody, UpdateRealStateBody } from '@/schemas/realstate.schema'
import type { RealState } from '@/prisma/generated'

class RealStateService {
    async getByAllocationId(allocationId: number): Promise<RealState[] | null> {
        return await prisma.realState.findMany({
            where: { allocationId }
        })
    }

    async create(data: CreateRealStateBody): Promise<RealState> {
        return await prisma.realState.create({ data })
    }

    async update(id: number, data: UpdateRealStateBody): Promise<RealState> {
        return await prisma.realState.update({
            where: { id },
            data
        })
    }

    async delete(id: number): Promise<RealState> {
        return await prisma.realState.delete({
            where: { id }
        })
    }
}

export const realStateService = new RealStateService()
```
