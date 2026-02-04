"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setTasks } from "@/redux/features/tasksSlice";
import Board from "@/components/Board";

export default function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function loadTasks() {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      dispatch(setTasks(data));
    }

    loadTasks();
  }, [dispatch]);

  return (
    <div className="p-4">
      <Board />
    </div>
  );
}
