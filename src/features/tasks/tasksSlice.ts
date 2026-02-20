import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Status =
  | "new"
  | "active"
  | "ready"
  | "closed";

export interface Task {
  id: number;
  title: string;
  createdBy: string;
  assignedTo: string;
  deadline: string;
  status: Status;
}

interface TasksState {
  list: Task[];
}

const initialState: TasksState = {
  list: [
    {
      id: 1,
      title: "Create Login UI",
      createdBy: "Alice",
      assignedTo: "Bob",
      deadline: "2026-02-25",
      status: "new",
    },
    {
      id: 3,
      title: "Implement Auth API",
      createdBy: "Sam",
      assignedTo: "Rita",
      deadline: "2026-02-28",
      status: "active",
    },
  ],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.list.push(action.payload);
    },

    deleteTask: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter(
        task => task.id !== action.payload
      );
    },

    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.list.findIndex(
        t => t.id === action.payload.id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },

    moveNext: (state, action: PayloadAction<number>) => {
      const task = state.list.find(
        t => t.id === action.payload
      );
      if (!task) return;

      const flow: Status[] = [
        "new",
        "active",
        "ready",
        "closed",
      ];

      const currentIndex = flow.indexOf(task.status);
      if (currentIndex < flow.length - 1) {
        task.status = flow[currentIndex + 1];
      }
    },
  },
});

export const {
  addTask,
  deleteTask,
  updateTask,
  moveNext,
} = tasksSlice.actions;

export default tasksSlice.reducer;