
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

console.log("Gallery:", typeof prisma.gallery);

await prisma.$disconnect();
