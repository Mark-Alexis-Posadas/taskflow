import { prisma } from "@/lib/prisma";

export async function GET() {
  const workspace = await prisma.workspace.create({
    data: {
      name: "Test Workspace",
    },
  });

  const board = await prisma.board.create({
    data: {
      name: "Test Board",
      workspaceId: workspace.id,
    },
  });

  const column = await prisma.column.create({
    data: {
      name: "To Do",
      order: 1,
      boardId: board.id,
    },
  });

  return Response.json({
    workspace,
    board,
    column,
  });
}
