"use client";
import { Draggable } from "@hello-pangea/dnd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { removeTask, editTask } from "@/redux/features/tasksSlice";

export default function TaskCard({ task, index }: any) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const dispatch = useDispatch();

  const handleDelete = async () => {
    await fetch("/api/tasks", {
      method: "DELETE",
      body: JSON.stringify({ id: task._id }),
      headers: { "Content-Type": "application/json" },
    });
    dispatch(removeTask(task._id));
  };

  const handleSave = async () => {
    const res = await fetch("/api/tasks", {
      method: "PATCH",
      body: JSON.stringify({ id: task._id, title }),
      headers: { "Content-Type": "application/json" },
    });
    const updated = await res.json();
    dispatch(editTask(updated));
    setEditing(false);
  };

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided) => (
        <div
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          ref={provided.innerRef}
          className="
            bg-white 
            border border-gray-200 
            rounded-lg 
            p-3 
            shadow-sm 
            hover:shadow-md 
            transition-all 
            duration-150 
            cursor-pointer
          "
        >
          {/* Normal View */}
          {!editing ? (
            <div className="flex justify-between items-start gap-2">
              {/* Task Title */}
              <div>
                <div className="font-semibold text-gray-700">{task.title}</div>

                {task.description && (
                  <div className="text-sm text-gray-600">
                    {task.description}
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-1 ml-2 text-sm">
                <button
                  onClick={() => setEditing(true)}
                  className="
                    px-2 py-1 rounded 
                    bg-blue-50 
                    text-blue-700 
                    hover:bg-blue-100
                    transition
                  "
                >
                  Edit
                </button>

                <button
                  onClick={handleDelete}
                  className="
                    px-2 py-1 rounded 
                    bg-red-50 
                    text-red-600 
                    hover:bg-red-100
                    transition
                  "
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            /* Edit Mode */
            <div className="space-y-3">
              <input
                className="
                  w-full p-2 
                  border border-gray-300 
                  rounded-md 
                  shadow-sm 
                  focus:outline-none 
                  focus:ring-2 
                  focus:ring-blue-400
                "
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="
                    px-3 py-1.5 
                    bg-blue-600 
                    text-white 
                    rounded-md 
                    hover:bg-blue-700 
                    transition
                  "
                >
                  Save
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="
                    px-3 py-1.5 
                    rounded-md 
                    border border-gray-300 
                    hover:bg-gray-100 
                    transition
                  "
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
