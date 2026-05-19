import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma";
import bcrypt from 'bcrypt';


const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.user.upsert({
        where: { email: 'admin@test.com' },
        update: {},
        create: {
            email: 'admin@test.com',
            password: await bcrypt.hashSync('12345678', 10),
        }
    })
    console.log("Seeding completed");
};

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    })
