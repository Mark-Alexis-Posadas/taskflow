import { prisma } from "@/lib/prisma";

export async function GET() {
  const columns = await prisma.column.findMany();

  console.log(columns);

  return Response.json(columns);
}
