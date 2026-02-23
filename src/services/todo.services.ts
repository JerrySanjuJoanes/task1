"use client";
import { useAPI } from "../hooks/useAPI";


export const useWorkItemsService = () => {
  const { get, post } = useAPI();

  const getTodos = async () => {
    return await get("/");
  };

  const writeTodo = async (payload: any) => {
    return await post("/add", payload);
  };

  return {
    getTodos,
    writeTodo,
  };
};