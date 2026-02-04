import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Task } from "@/models/Task";

/* ------------------------- GET ALL TASKS ------------------------- */
export async function GET() {
  await connectDB();

  const tasks = await Task.find().sort({ createdAt: 1 });

  return NextResponse.json(
    tasks.map((t) => ({ ...t.toObject(), _id: t._id.toString() }))
  );
}

/* ------------------------- CREATE TASK ------------------------- */
export async function POST(req: Request) {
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
}

/* ------------------------- UPDATE STATUS ------------------------- */
export async function PUT(req: Request) {
  await connectDB();
  const { id, status } = await req.json();

  await Task.findByIdAndUpdate(id, { status });

  return NextResponse.json({ success: true });
}

/* ------------------------- EDIT TITLE / DESCRIPTION ------------------------- */
export async function PATCH(req: Request) {
  await connectDB();
  const { id, title, description } = await req.json();

  const updated = await Task.findByIdAndUpdate(
    id,
    { title, description },
    { new: true }
  );

  return NextResponse.json({
    ...updated!.toObject(),
    _id: updated!._id.toString(),
  });
}

/* ------------------------- DELETE TASK ------------------------- */
export async function DELETE(req: Request) {
  await connectDB();
  const { id } = await req.json();

  await Task.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}
