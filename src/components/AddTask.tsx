"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "@/redux/features/tasksSlice";

export default function AddTask({ defaultStatus = "todo" as any }) {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title: title.trim(), status: defaultStatus }),
      headers: { "Content-Type": "application/json" },
    });

    const created = await res.json();

    dispatch(
      addTask({
        _id: created._id,
        title: created.title,
        description: created.description || "",
        status: created.status,
        createdAt: created.createdAt,
      })
    );

    setTitle("");
  };

  return (
    <form onSubmit={handleCreate} className="mt-3">
      <input
        className="w-full p-2.5 rounded-lg border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        placeholder="Add a card..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="px-4 py-2 text-black text-sm font-medium transition flex items-center gap-2"
        type="submit"
      >
        <span className="text-lg font-bold">+</span>
        Add
      </button>
    </form>
  );
}
