import { prisma } from "@/lib/prisma";

export async function GET() {
  const tasks = await prisma.task.findMany();
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();

  const task = await prisma.task.create({
    data: {
      title: body.title,
      content: body.content,
      order: body.order ?? 1,
      columnId: body.columnId,
    },
  });

  return Response.json(task);
}
