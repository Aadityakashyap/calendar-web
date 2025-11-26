import { NextResponse, NextRequest } from "next/server";
import Event from "@/models/Event";
import { connectDB } from "@/lib/db";
import { EventSchema } from "@/utils/validate";

export const GET = async (req: NextRequest) => {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    const query: any = {};
    if (start && end) {
      query.$or = [
        { start: { $lt: new Date(end) }, end: { $gt: new Date(start) } }, // overlaps
      ];
    }

    const events = await Event.find(query).sort({ start: 1 }).lean();
    return NextResponse.json(events);
  } catch (err) {
    console.error("Error in GET /api/events", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};

export const POST = async (req: NextRequest) => {
  try {
    await connectDB();
    const data = await req.json();
    const parsed = EventSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const body = parsed.data;
    const doc = await Event.create({
      ...body,
      start: new Date(body.start as any),
      end: new Date(body.end as any),
    });
    return NextResponse.json(doc, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/events", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
