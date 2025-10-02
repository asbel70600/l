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

3. I have a full resource insurance ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/insurance.ts
```typescript
import { type FastifyInstance } from 'fastify'
import { type ZodTypeProvider } from 'fastify-type-provider-zod'
import { type Insurance } from '@/prisma/generated'
import { insuranceService } from '../services/crud_insurance.service'
import {
    type CreateInsuranceBody,
    type UpdateInsuranceBody,
    type UpdateInsuranceParams,
    type DeleteInsuranceParams,
    type InsurancesFromUserQuery
} from '@/schemas/insurance.schema'
import { createInsuranceDocs, deleteInsuranceDocs, getInsurancesByUserDocs, updateInsuranceDocs } from 'docs/insurance.doc'

export default async function insuranceRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromUser = { Querystring: InsurancesFromUserQuery, Reply: Insurance[] };
    type Create = { Body: CreateInsuranceBody, Reply: Insurance };
    type Update = { Params: UpdateInsuranceParams, Body: UpdateInsuranceBody, Reply: Insurance };
    type Delete = { Params: DeleteInsuranceParams, Reply: Insurance };

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '/',
        { schema: getInsurancesByUserDocs },
        async (request, reply) => {
            const result = await insuranceService.getById(request.query.userId)
            if (!result) return reply.code(404)
            return result
        })

    server.post<Create>(
        '/',
        { schema: createInsuranceDocs },
        async (request) => {
            return await insuranceService.create(request.body)
        })

    server.put<Update>(
        '/:id',
        { schema: updateInsuranceDocs },
        async (request, reply) => {
            try {
                return await insuranceService.update(request.params.id, request.body)
            } catch {
                return reply.code(404)
            }
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteInsuranceDocs },
        async (request, reply) => {
            try {
                return await insuranceService.delete(request.params.id)
            } catch {
                return reply.code(404)
            }
        })
}
```

@file src/schemas/insurance.schema.ts
```typescript
import { z } from 'zod'

export const insuranceTypeSchema = z.enum(['LIFE', 'DISABILITY'])
export type InsuranceType = z.infer<typeof insuranceTypeSchema>

export const createInsuranceBody = z.object({
    name: z.string(),
    type: insuranceTypeSchema,
    premium: z.number().positive("Premium must be positive").multipleOf(0.01),
    insured_value: z.number().positive("Insured value must be positive").multipleOf(0.01),
    start_date: z.iso.datetime(),
    end_date: z.iso.datetime().optional()
})

export const updateInsuranceBody = createInsuranceBody.partial()
export const updateInsuranceParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteInsuranceParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const insurancesFromUserQuery = z.object({
    userId: z.string().transform((val) => parseInt(val, 10))
})


export type InsurancesFromUserQuery = z.infer<typeof insurancesFromUserQuery>

export type CreateInsuranceBody = z.infer<typeof createInsuranceBody>

export type UpdateInsuranceBody = z.infer<typeof updateInsuranceBody>
export type UpdateInsuranceParams = z.infer<typeof updateInsuranceParams>

export type DeleteInsuranceParams = z.infer<typeof deleteInsuranceParams>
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

# Task: insurance

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/insurance.service.ts:
```typescript
import { type Insurance } from '@/prisma/generated'
import { type CreateInsuranceBody, type UpdateInsuranceBody } from '@/schemas/insurance.schema'

class InsuranceService {
    async getById(userId: number): Promise<Insurance[] | null> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async create(data: CreateInsuranceBody): Promise<Insurance> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async update(id: number, data: UpdateInsuranceBody): Promise<Insurance> {
        // Implementation here
        throw new Error('Not implemented')
    }

    async delete(id: number): Promise<Insurance> {
        // Implementation here
        throw new Error('Not implemented')
    }
}

export const insuranceService = new InsuranceService()
```
