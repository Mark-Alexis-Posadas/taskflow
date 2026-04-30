"use client";

import { Box, Flex, Text } from "@chakra-ui/react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import { useBoard } from "@/hooks/useBoard";

export default function BoardClient({ initialData }: any) {
  const { data: board, isLoading } = useBoard(initialData.id);

  const [data, setData] = useState(initialData);

  // 🔥 sync server + client data
  useEffect(() => {
    if (board) {
      setData(board);
    }
  }, [board]);

  if (isLoading) return <p>Loading...</p>;

  const onDragEnd = (result: any) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceColIndex = data.columns.findIndex(
      (col: any) => col.id === source.droppableId,
    );

    const destColIndex = data.columns.findIndex(
      (col: any) => col.id === destination.droppableId,
    );

    const sourceCol = data.columns[sourceColIndex];
    const destCol = data.columns[destColIndex];

    const sourceTasks = [...sourceCol.tasks];
    const destTasks =
      source.droppableId === destination.droppableId
        ? sourceTasks
        : [...destCol.tasks];

    const [movedTask] = sourceTasks.splice(source.index, 1);

    movedTask.columnId = destination.droppableId;

    destTasks.splice(destination.index, 0, movedTask);

    const newColumns = [...data.columns];
    newColumns[sourceColIndex].tasks = sourceTasks;
    newColumns[destColIndex].tasks = destTasks;

    setData({
      ...data,
      columns: newColumns,
    });

    // 👉 next step: mutation (save sa DB)
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Flex gap={6} p={6} overflowX="auto">
        {data.columns.map((column: any) => (
          <Droppable droppableId={column.id} key={column.id}>
            {(provided) => (
              <Box
                ref={provided.innerRef}
                {...provided.droppableProps}
                minW="300px"
                bg="gray.100"
                p={4}
                rounded="lg"
              >
                <Text fontWeight="bold" mb={4}>
                  {column.name} {/* 🔥 fix: name not title */}
                </Text>

                {column.tasks.map((task: any, index: number) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided, snapshot) => (
                      <Box
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        mb={3}
                        p={4}
                        bg="white"
                        borderRadius="12px"
                        border="1px solid"
                        borderColor="gray.200"
                        boxShadow={snapshot.isDragging ? "lg" : "sm"}
                        transform={
                          snapshot.isDragging ? "rotate(2deg)" : "none"
                        }
                        transition="all 0.15s ease"
                        cursor="grab"
                        _hover={{
                          boxShadow: "md",
                          transform: "translateY(-2px)",
                        }}
                        _active={{
                          cursor: "grabbing",
                        }}
                      >
                        {/* Title */}
                        <Box fontWeight="600" fontSize="sm" color="gray.800">
                          {task.title}
                        </Box>

                        {/* Optional content preview */}
                        {task.content && (
                          <Box
                            fontSize="xs"
                            color="gray.500"
                            mt={1}
                            noOfLines={2}
                          >
                            {task.content}
                          </Box>
                        )}
                      </Box>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </Box>
            )}
          </Droppable>
        ))}
      </Flex>
    </DragDropContext>
  );
}
