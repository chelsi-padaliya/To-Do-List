import mongoose, { Schema, model, models } from "mongoose";

const TaskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: ["todo", "progress", "done", "qa"],
      default: "todo",
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Prevent model overwrite when hot reload
export const Task = models.Task || model("Task", TaskSchema);
