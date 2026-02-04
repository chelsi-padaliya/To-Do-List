"use client";

import { DragDropContext } from "@hello-pangea/dnd";
import { useDispatch, useSelector } from "react-redux";
import Column from "./Column";
import { updateTaskStatus } from "@/redux/features/tasksSlice";
import { RootState } from "@/redux/store";

const columns = [
  { id: "todo", title: "To-Do" },
  { id: "progress", title: "Progress" },
  { id: "done", title: "Done" },
  { id: "qa", title: "Q/A" },
];

export default function Board() {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  const onDragEnd = async (result: any) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    dispatch(updateTaskStatus({ id: draggableId, status: destination.droppableId as any }));

    try {
      await fetch("/api/tasks", {
        method: "PUT",
        body: JSON.stringify({ id: draggableId, status: destination.droppableId }),
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {columns.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={tasks.filter((task) => task.status === col.id)}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
