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

3. I have a full resource allocation ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/allocation.ts
```typescript
import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { type Allocation } from '@/prisma/generated'
import { allocationService } from '../services/crud_allocation.service'
import {
    type CreateAllocationBody,
    type UpdateAllocationBody,
    type UpdateAllocationParams,
    type DeleteAllocationParams,
    type AllocationsFromUserQuery,
    type DuplicateAllocationParams,
    type DuplicateAllocationBody
} from '../schemas/allocation.schema'
import { createAllocationDocs, deleteAllocationDocs, duplicateAllocationDocs, getAllocationsByUserDocs, updateAllocationDocs } from 'docs/allocation.doc'

type FromUser = { Querystring: AllocationsFromUserQuery, Reply: Allocation[] };
type Create = { Body: CreateAllocationBody, Reply: Allocation };
type Update = { Params: UpdateAllocationParams, Body: UpdateAllocationBody, Reply: Allocation };
type Delete = { Params: DeleteAllocationParams, Reply: Allocation };
type Duplicate = { Params: DuplicateAllocationParams, Body: DuplicateAllocationBody, Reply: Allocation };

export default async function allocationRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '/',
        { schema: getAllocationsByUserDocs },
        async (request, reply) => {
            const result = await allocationService.getById(request.query.userId)
            if (!result) return reply.code(404)
            return result
        })

    server.post<Create>(
        '/',
        { schema: createAllocationDocs },
        async (request) => {
            return await allocationService.create(request.body)
        })

    server.put<Update>(
        '/:id',
        { schema: updateAllocationDocs },
        async (request, reply) => {
            try {
                return await allocationService.update(request.params.id, request.body)
            } catch {
                return reply.code(404)
            }
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteAllocationDocs },
        async (request, reply) => {
            try {
                return await allocationService.delete(request.params.id)
            } catch {
                return reply.code(404)
            }
        })

    server.post<Duplicate>(
        '/:id/duplicate',
        { schema: duplicateAllocationDocs },
        async (request) => {
            return await allocationService.duplicateWithID(request.params.id, request.body)
        })
}
```

@file src/schemas/allocation.schema.ts
```typescript
// src/schemas/allocation.schema.ts
import { z } from 'zod'

export const createAllocationBody = z.object({
    name: z.string(),
    value: z.number().positive("Value must be positive").multipleOf(0.01)
})

export const updateAllocationBody = createAllocationBody.partial()
export const updateAllocationParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteAllocationParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const allocationsFromUserQuery = z.object({
    userId: z.string().transform((val) => parseInt(val, 10))
})

export const duplicateAllocationParams = z.object({
    id: z.number().int().min(1, "ID must be a positive integer")
})

export const duplicateAllocationBody = z.object({
    name: z.string(),
    value: z.number().positive("Value must be positive").multipleOf(0.01)
})


export type AllocationsFromUserQuery = z.infer<typeof allocationsFromUserQuery>

export type CreateAllocationBody = z.infer<typeof createAllocationBody>

export type UpdateAllocationBody = z.infer<typeof updateAllocationBody>
export type UpdateAllocationParams = z.infer<typeof updateAllocationParams>

export type DeleteAllocationParams = z.infer<typeof deleteAllocationParams>

export type DuplicateAllocationParams = z.infer<typeof duplicateAllocationParams>
export type DuplicateAllocationBody = z.infer<typeof duplicateAllocationBody>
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

# Task: allocation

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/allocation.service.ts:
```typescript
import { type Allocation } from '@/prisma/generated'
import { type CreateAllocationBody, type DuplicateAllocationBody, type UpdateAllocationBody } from '@/schemas/allocation.schema'

class AllocationService {
    async getById(userId: number): Promise<Allocation[] | null> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async create(data: CreateAllocationBody): Promise<Allocation> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async update(id: number, data: UpdateAllocationBody): Promise<Allocation> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async delete(id: number): Promise<Allocation> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async duplicateWithID(id: number, data: DuplicateAllocationBody): Promise<Allocation> {
        // Implementation here
        throw new Error('Not implemented')
    }
}

export const allocationService = new AllocationService()
```
