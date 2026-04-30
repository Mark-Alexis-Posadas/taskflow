import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  context: { params: Promise<{ boardId: string }> },
) {
  const { boardId } = await context.params; // 🔥 FIX

  console.log("API BOARD ID:", boardId);

  if (!boardId) {
    return Response.json({ error: "No boardId" }, { status: 400 });
  }

  const board = await prisma.board.findUnique({
    where: { id: boardId },
    include: {
      columns: {
        orderBy: { order: "asc" },
        include: {
          tasks: {
            orderBy: { order: "asc" },
          },
        },
      },
    },
  });

  if (!board) {
    return Response.json({ error: "Board not found" }, { status: 404 });
  }

  return Response.json(board);
}
