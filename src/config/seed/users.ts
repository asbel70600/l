import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    await prisma.user.deleteMany()
    const users = await prisma.user.createMany({
        data: [
            {
                name: 'Alice Johnson',
                birth_date: new Date('1990-05-15'),
            },
            {
                name: 'Bob Smith',
                birth_date: new Date('1985-08-22'),
            },
            {
                name: 'Charlie Davis',
                birth_date: new Date('1992-11-30'),
            },
            {
                name: 'Diana Martinez',
                birth_date: new Date('1988-03-10'),
            },
        ],
    })

    console.log(`Created ${users.count} users`)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
