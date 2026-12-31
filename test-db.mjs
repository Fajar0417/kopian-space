
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

try {
  await prisma.$connect();
  console.log("Koneksi database berhasil!");

  const result = await prisma.$queryRaw`SELECT current_database() AS database`;
  console.log(result);
} catch (error) {
  console.error("Koneksi gagal:");
  console.error(error);
} finally {
  await prisma.$disconnect();
}
