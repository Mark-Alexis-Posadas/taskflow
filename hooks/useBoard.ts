import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useBoard = (boardId: string) => {
  return useQuery({
    queryKey: ["board", boardId],
    queryFn: async () => {
      const { data } = await axios.get(`/api/boards/${boardId}`);
      return data;
    },
  });
};
