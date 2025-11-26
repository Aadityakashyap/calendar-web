import { model, models, Schema } from "mongoose";

const EventSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    color: { type: String, default: "accent.purple" },
    allDay: { type: Boolean, default: false },
  },
  { timestamps: true }
);

EventSchema.index({ start: 1, end: 1 });

export type EventDoc = {
  _id: string;
  title: string;
  description?: string;
  start: string | Date;
  end: string | Date;
  color?: string;
  allDay?: boolean;
};

export default models.Event || model("Event", EventSchema);
