import { prisma } from "@/lib/prisma";
import BoardClient from "../BoardClient";

export default async function Board({
  params,
}: {
  params: Promise<{ boardId: string }>;
}) {
  const { boardId } = await params;

  if (!boardId) {
    return <div>No boardId</div>;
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
    return <div>Board not found</div>;
  }

  return <BoardClient initialData={board} />;
}
