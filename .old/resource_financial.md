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

3. I have a full resource financial ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/financial.ts
```typescript
import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import {
    type FinancialsFromAllocationQuery,
    type CreateFinancialBody,
    type UpdateFinancialBody,
    type UpdateFinancialParams,
    type DeleteFinancialParams
} from '../schemas/financial.schema'
import { financialService } from '../services/crud_financial.service'
import { type Financial } from '@/prisma/generated'
import { createFinancialDocs, deleteFinancialDocs, getFinancialsByAllocationDocs, updateFinancialDocs } from 'docs/financial.doc'

export default async function financialRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromAllocation = { Querystring: FinancialsFromAllocationQuery, Reply: Financial[] };
    type Create = { Body: CreateFinancialBody, Reply: Financial };
    type Update = { Params: UpdateFinancialParams, Body: UpdateFinancialBody, Reply: Financial };
    type Delete = { Params: DeleteFinancialParams, Reply: Financial };

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromAllocation>(
        '/',
        { schema: getFinancialsByAllocationDocs },
        async (request, reply) => {
            const result = await financialService.getByAllocationId(request.query.allocationId)
            if (!result) return reply.code(404)
            return result
        })

    server.post<Create>(
        '/',
        { schema: createFinancialDocs },
        async (request) => {
            return await financialService.create(request.body)
        })

    server.put<Update>(
        '/:id',
        { schema: updateFinancialDocs },
        async (request, reply) => {
            try {
                return await financialService.update(request.params.id, request.body)
            } catch {
                return reply.code(404)
            }
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteFinancialDocs },
        async (request, reply) => {
            try {
                return await financialService.delete(request.params.id)
            } catch {
                return reply.code(404)
            }
        })
}
```

@file src/schemas/financial.schema.ts
```typescript
import { z } from 'zod'

export const createFinancialBody = z.object({
    allocationId: z.number().positive("allocationId must be a positive integer")
})

export const updateFinancialBody = createFinancialBody.partial()
export const updateFinancialParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteFinancialParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const financialsFromAllocationQuery = z.object({
    allocationId: z.string().transform((val) => parseInt(val, 10))
})

export type FinancialsFromAllocationQuery = z.infer<typeof financialsFromAllocationQuery>

export type CreateFinancialBody = z.infer<typeof createFinancialBody>

export type UpdateFinancialBody = z.infer<typeof updateFinancialBody>
export type UpdateFinancialParams = z.infer<typeof updateFinancialParams>

export type DeleteFinancialParams = z.infer<typeof deleteFinancialParams>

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

# Task: financial

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/financial.service.ts:
```typescript
import { prisma } from '@/config/lib/prisma'
import {
    type CreateFinancialBody,
    type UpdateFinancialBody
} from '../schemas/financial.schema'
import { type Financial } from '@/prisma/generated'

class FinancialService {
    async getByAllocationId(allocationId: number): Promise<Financial[] | null> {
        return prisma.financial.findMany({ where: { allocationId } })
    }

    async create(data: CreateFinancialBody): Promise<Financial> {
        return prisma.financial.create({ data })
    }

    async update(id: number, data: UpdateFinancialBody): Promise<Financial> {
        return prisma.financial.update({
            where: { id },
            data
        })
    }

    async delete(id: number): Promise<Financial> {
        return prisma.financial.delete({ where: { id } })
    }
}

export const financialService = new FinancialService()
```
