import { prisma } from '@/config/lib/prisma'
import { Frequency, TransactionType, type Property, type Property_Simulation, type User } from '@/prisma/generated'
import { type UserStatus } from '@/schemas/projection.schema'

export interface SimulationRequestError {
    message: string
    wrongField?: string
}

export interface Projection {
    projectionData: ProjectionData[]
    simulationId: number
}

export interface ProjectionData {
    year: number
    wealth: number
}


function isDateInYear(date: Date, year: number): boolean {
    return date.getFullYear() === year
}

function monthsToYearEnd(date: Date): number {
    const currentMonth = date.getMonth() // 0-11
    return 11 - currentMonth // Months remaining (inclusive of current)
}

function yearsOverlap(start_year: Date, end_year: Date | null, year: number): boolean {
    if (!end_year) {
        return start_year.getFullYear() <= year
    }
    return start_year.getFullYear() <= year && end_year.getFullYear() >= year
}

function months_of_overlap(start_date: Date, end_date: Date | null, year: number): number {
    if (!end_date) {
        end_date = new Date(9999, 11, 31) // Far future date
    }

    const start_of_year = new Date(year, 0, 1)
    const end_of_year = new Date(year, 11, 31)

    const effective_start = start_date > start_of_year ? start_date : start_of_year
    const effective_end = end_date < end_of_year ? end_date : end_of_year

    if (effective_start > effective_end) {
        return 0 // No overlap
    }

    return effective_end.getMonth() - effective_start.getMonth() + 1 // +1 to include the starting month
}

export const projectionService = {
    async getProjection(simulationId: number, status: UserStatus): Promise<Record<number, number> | SimulationRequestError> {
        const simulation = await prisma.simulation.findUnique({
            where: { id: simulationId },
            include: {
                liquidAssets: {
                    include: {
                        asset: true,
                    },
                },
                properties: {
                    include: {
                        property: {
                            include: { financing: true },
                        },
                    },
                },
                insurances: {
                    include: {
                        insurance: true,
                    },
                },
                transactions: {
                    include: {
                        transaction: {
                            include: { period_data: true },
                        },
                    },
                },
            },
        })

        if (!simulation) return { message: 'Simulation not found' }

        const currentYear = new Date().getFullYear()
        const endYear = 2060

        const projection: Record<number, number> = {}

        for (let year = currentYear; year <= endYear; year++) {
            projection[year] = 0
        }

        const assets = simulation.liquidAssets.map((la) => la.asset)
        const insurances = simulation.insurances.map((i) => i.insurance)

        const tmp_transactions = simulation.transactions.map((t) => t.transaction)
        const periodicTransactions = tmp_transactions
            .filter((pt) => pt.period_data?.transactionId !== null)
        const transactions = tmp_transactions.filter((t) => t.period_data === null)

        const tmp_properties = simulation.properties.map((p) => p.property)
        const financingProperties = tmp_properties.filter((p) => p.financingId !== null)
        const properties = tmp_properties.filter((p) => p.financingId === null)

        for (const asset of assets) {
            const year: number = asset.date.getFullYear()
            const expense: number = Number(asset.value)
            if (year in projection && projection[year]) {
                projection[year] -= expense
            }
        }

        for (const transaction of transactions) {
            const year: number = transaction.date.getFullYear()
            const expense: number = Number(transaction.value)
            if (year in projection && projection[year]) {
                if (transaction.type === TransactionType.INCOME) {
                    projection[year] += expense
                } else {
                    projection[year] -= expense
                }
            }
        }

        for (const pt of periodicTransactions) {
            let expense: number = Number(pt.value)

            for (const year of Object.keys(projection).map(Number)) {
                if (!projection[year]) continue

                if (pt.type === TransactionType.EXPENSE) expense *= -1

                if (pt.period_data?.frequency === Frequency.ANNUAL && yearsOverlap(pt.date, pt.period_data?.end_date, year))
                    projection[year] += expense

                if (pt.period_data?.frequency === Frequency.MONTHLY)
                    projection[year] += expense * months_of_overlap(pt.date, pt.period_data.end_date, year)
            }

        }

        for (const property of properties) {
            const year = property.date.getFullYear()
            if (projection[year])
                projection[year] -= Number(property.value)
        }

        for (const property of financingProperties) {
            const financing = property.financing
            if (!financing) continue

            const downPayment = Number(financing.downPayment)
            const value = Number(property.value)
            const interestRate = Number(financing.interest) / 100
            const installments = Number(financing.installments)

            const still_to_pay = (value - downPayment) * (1 + interestRate)

            const start_date = property.date
            const end_date = new Date(start_date)
            end_date.setMonth(start_date.getMonth() + installments)
            const monthly_value = still_to_pay / installments

            for (const year of Object.keys(projection).map(Number)) {
                if (!projection[year]) continue
                const months = months_of_overlap(start_date, end_date, year)
                projection[year] -= monthly_value * months
            }
        }


        for (const insurance of insurances) {
            for (const year of Object.keys(projection).map(Number)) {
                if (!projection[year]) continue
                if (year >= currentYear) break

                const months = months_of_overlap(insurance.start_date, insurance.end_date, year)
                projection[year] -= Number(insurance.premium) * months

            }

            let insurance_ended = false
            if (status === 'ALIVE' || status === null) continue
            if (!projection[currentYear]) continue

            if ((insurance.type === 'LIFE' && status === 'DEAD')
                || (insurance.type === 'DISABILITY' && status === 'INVALID')) {
                projection[currentYear] += Number(insurance.insured_value)
                continue
            } else {
                const months = months_of_overlap(insurance.start_date, insurance.end_date, currentYear)
                projection[currentYear] -= Number(insurance.premium) * months
            }

            for (const year of Object.keys(projection).map(Number)) {
                if (!projection[year]) continue
                if (year <= currentYear) continue

                const months = months_of_overlap(insurance.start_date, insurance.end_date, year)
                projection[year] -= Number(insurance.premium) * months
            }
        }




        let whealth = 0;
        for (const year of Object.keys(projection).map(Number).sort((a, b) => a - b)) {
            if (!projection[year]) continue
            whealth += projection[year]
            projection[year] = whealth
        }

        return projection
    },
}


