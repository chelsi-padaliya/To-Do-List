import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Task } from "@/models/Task";

/* ------------------------- GET ALL TASKS ------------------------- */
export async function GET() {
  try {
    await connectDB();
    const tasks = await Task.find().sort({ createdAt: 1 });
    return NextResponse.json(
      tasks.map((t) => ({ ...t.toObject(), _id: t._id.toString() }))
    );
  } catch (error) {
    console.error("GET /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

/* ------------------------- CREATE TASK ------------------------- */
export async function POST(req: Request) {
  try {
    await connectDB();
    const { title, description = "", status = "todo" } = await req.json();

    if (!title) {
      return NextResponse.json({ error: "Title required" }, { status: 400 });
    }

    const task = await Task.create({ title, description, status });

    return NextResponse.json({
      ...task.toObject(),
      _id: task._id.toString(),
    });
  } catch (error) {
    console.error("POST /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  }
}

/* ------------------------- UPDATE STATUS ------------------------- */
export async function PUT(req: Request) {
  try {
    await connectDB();
    const { id, status } = await req.json();

    await Task.findByIdAndUpdate(id, { status });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

/* ------------------------- EDIT TITLE / DESCRIPTION ------------------------- */
export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, title, description } = await req.json();

    const updated = await Task.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({
      ...updated.toObject(),
      _id: updated._id.toString(),
    });
  } catch (error) {
    console.error("PATCH /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

/* ------------------------- DELETE TASK ------------------------- */
export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();

    await Task.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/tasks error:", error);
    return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
  }
}
