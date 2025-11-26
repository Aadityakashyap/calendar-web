import { NextResponse, NextRequest } from "next/server";
import Event from "@/models/Event";
import { connectDB } from "@/lib/db";
import { EventSchema } from "@/utils/validate";

export const PATCH = async (
  req: NextRequest,
  { params }: { params: { id: string } }
) => {
  await connectDB();
  const { id } = await params;
  const data = await req.json();
  const parsed = EventSchema.partial().safeParse(data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const updated = await Event.findByIdAndUpdate(
    id,
    {
      ...parsed.data,
      ...(parsed.data.start
        ? { start: new Date(parsed.data.start as any) }
        : {}),
      ...(parsed.data.end ? { end: new Date(parsed.data.end as any) } : {}),
    },
    { new: true }
  ).lean();
  return NextResponse.json(updated);
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: { id: string } }
) => {
  await connectDB();
  const { id } = await params;
  await Event.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
};
