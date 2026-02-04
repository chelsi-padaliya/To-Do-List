import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Status = "todo" | "progress" | "done" | "qa";

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: Status;
  createdAt?: string;
}

interface TasksState {
  tasks: Task[];
}

const initialState: TasksState = { tasks: [] };

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks(state, action: PayloadAction<Task[]>) {
      state.tasks = action.payload;
    },
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.unshift(action.payload); // newest on top
    },
    removeTask(state, action: PayloadAction<string>) {
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
    },
    editTask(state, action: PayloadAction<Task>) {
      state.tasks = state.tasks.map((t) =>
        t._id === action.payload._id ? action.payload : t
      );
    },
    updateTaskStatus(
      state,
      action: PayloadAction<{ id: string; status: Status }>
    ) {
      state.tasks = state.tasks.map((t) =>
        t._id === action.payload.id ? { ...t, status: action.payload.status } : t
      );
    },
  },
});

export const { setTasks, addTask, removeTask, editTask, updateTaskStatus } =
  tasksSlice.actions;
export default tasksSlice.reducer;
