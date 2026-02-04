"use client";

import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import AddTask from "./AddTask";

export default function Column({ id, title, tasks }: any) {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-300 shadow-sm rounded-xl p-4 min-h-[260px] transition-all">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-lg text-gray-700 tracking-wide">{title}</h2>
      </div>

      <Droppable droppableId={id}>
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-3 min-h-[150px] pb-2"
          >
            {tasks.map((task: any, index: number) => (
              <TaskCard key={task._id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="mt-3">
        <AddTask defaultStatus={id} />
      </div>
    </div>
  );
}
