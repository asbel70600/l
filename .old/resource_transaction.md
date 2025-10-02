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

3. I have a full resource transaction ready:
	- route_handler
	- schema
	- service

# ANSWER FORMAT
The files look like this:

@file: src/routes/transaction.ts
```typescript
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { transactionService } from '@/services/crud_transaction.service'
import type { Transaction } from '@/prisma/generated'
import { type CreateTransactionBody, type DeleteTransactionParams, type TransactionsFromUserQuery, type UpdateTransactionBody, type UpdateTransactionParams } from '@/schemas/transaction.schema';
import { createTransactionDocs, deleteTransactionDocs, getTransactionsByUserDocs, updateTransactionDocs } from 'docs/transaction.doc';

export default async function transactionRoutes(fastify: FastifyInstance {{{{route}}}} { withTypeProvider: () => FastifyInstance }): Promise<void> {
    type FromUser = { Querystring: TransactionsFromUserQuery, Reply: Transaction[] };
    type Create = { Body: CreateTransactionBody, Reply: Transaction | { message: string } };
    type Update = { Params: UpdateTransactionParams, Body: UpdateTransactionBody, Reply: Transaction | { message: string } };
    type Delete = { Params: DeleteTransactionParams, Reply: Transaction | { message: string } | void };

    const server = fastify.withTypeProvider<ZodTypeProvider>()

    server.get<FromUser>(
        '/',
        { schema: getTransactionsByUserDocs },
        async (request, reply) => {
            const result = await transactionService.getByUserId(request.query.userId)
            if (!result) return reply.code(404)
            return result
        })
    server.post<Create>(
        '/',
        { schema: createTransactionDocs },
        async (request, reply) => {
            const result = await transactionService.create(request.body)
            if (!result) return reply.code(400).send({ message: 'Failed to create transaction' })
            return result
        })

    server.put<Update>(
        '/:id',
        { schema: updateTransactionDocs },
        async (request, reply) => {
            const result = await transactionService.update(request.params.id, request.body)
            if (!result) return reply.code(404).send({ message: 'Transaction not found' })
            return result
        })

    server.delete<Delete>(
        '/:id',
        { schema: deleteTransactionDocs },
        async (request, reply) => {
            const result = await transactionService.delete(request.params.id)
            if (!result) return reply.code(404).send({ message: 'Transaction not found' })
            return reply.code(204).send()
        })
}
```

@file src/schemas/transaction.schema.ts
```typescript
import { z } from 'zod'

export const transactionTypeSchema = z.enum(['INCOME', 'EXPENSE'])
export type TransactionType = z.infer<typeof transactionTypeSchema>

export const createTransactionBody = z.object({
    type: transactionTypeSchema,
    value: z.number().positive("Value must be positive").multipleOf(0.01)
})

export const updateTransactionBody = createTransactionBody.partial()
export const updateTransactionParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const deleteTransactionParams = z.object({
    id: z.string().transform((val) => parseInt(val, 10))
})

export const transactionsFromUserQuery = z.object({
    userId: z.string().transform((val) => parseInt(val, 10))
})


export type TransactionsFromUserQuery = z.infer<typeof transactionsFromUserQuery>

export type CreateTransactionBody = z.infer<typeof createTransactionBody>

export type UpdateTransactionBody = z.infer<typeof updateTransactionBody>
export type UpdateTransactionParams = z.infer<typeof updateTransactionParams>

export type DeleteTransactionParams = z.infer<typeof deleteTransactionParams>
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

# Task: transaction

I want you to finish the service with proper error handling. Something simple, as small as possible
@file src/services/transaction.service.ts:
```typescript
import { prisma } from '@/config/lib/prisma'
import type { Transaction } from '@/prisma/generated'
import type { CreateTransactionBody, UpdateTransactionBody } from '@/schemas/transaction.schema'

class TransactionService {
    async getByUserId(userId: number): Promise<Transaction[] | null> {
        const transactions = await prisma.transaction.findMany({
            where: {
                simulations: {
                    some: {
                        simulation: {
                            userId: userId
                        }
                    }
                }
            }
        }).catch(() => null)

        if (!transactions) return null
        return transactions.length > 0 ? transactions : null
    }

    async create(data: CreateTransactionBody): Promise<Transaction | null> {
        return await prisma.transaction.create({
            data: data
        }).catch(() => null)
    }

    async update(id: number, data: UpdateTransactionBody): Promise<Transaction | null> {
        return await prisma.transaction.update({
            where: { id },
            data: data
        }).catch(() => null)
    }

    async delete(id: number): Promise<Transaction | null> {
        return await prisma.transaction.delete({
            where: { id }
        }).catch(() => null)
    }
}

export const transactionService = new TransactionService()
```
