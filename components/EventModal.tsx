"use client";

import { useEffect, useState } from "react";
import { EventInput } from "@/utils/validate";

const EventModal = ({
  open,
  event,
  onClose,
  onSave,
  onDelete,
}: {
  open: boolean;
  event: any | null;
  onClose: () => void;
  onSave: (payload: Partial<EventInput>) => Promise<void>;
  onDelete?: () => void;
}) => {
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [color, setColor] = useState("accent.purple");

  useEffect(() => {
    if (event) {
      setTitle(event.title || "");
      setStart(event.start || "");
      setEnd(event.end || "");
      setColor(event.color || "accent.purple");
    }
  }, [event]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 grid place-items-center z-50 px-3"
      role="dialog"
      aria-modal="true"
    >
      <div className="glass w-full max-w-md sm:max-w-lg md:max-w-xl p-4 sm:p-6 space-y-4 sm:space-y-6">
        <div className="text-lg sm:text-xl font-semibold">Event</div>

        <div className="space-y-3 sm:space-y-4">
          <label className="block text-sm">
            <span className="text-gray-300">
              Title <span className="text-red-500">*</span>
            </span>
            <input
              className="mt-1 w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Team sync"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="text-gray-300">Date</span>
            <input
              type="text"
              className="mt-1 w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white"
              value={formatLockedDate(start)}
              readOnly
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block text-sm">
              <span className="text-gray-300">Start</span>
              <input
                type="time"
                className="mt-1 w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500"
                value={toLocalTime(start)}
                onChange={(e) => setStart(updateTime(start, e.target.value))}
              />
            </label>

            <label className="block text-sm">
              <span className="text-gray-300">
                End <span className="text-accent-yellow text-xs">(End time &gt; Start time)</span>
              </span>
              <input
                type="time"
                className="mt-1 w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500"
                value={toLocalTime(end)}
                min={toLocalTime(start)}
                onChange={(e) => {
                  const newEnd = updateTime(end, e.target.value);
                  if (new Date(newEnd) < new Date(start)) {
                    setEnd(start);
                  } else {
                    setEnd(newEnd);
                  }
                }}
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="text-gray-300">Color</span>
            <select
              className="mt-1 w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 focus:border-blue-500"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option className="bg-bg" value="accent.purple">
                Purple
              </option>
              <option className="bg-bg" value="accent.blue">
                Blue
              </option>
              <option className="bg-bg" value="accent.green">
                Green
              </option>
              <option className="bg-bg" value="accent.red">
                Red
              </option>
              <option className="bg-bg" value="accent.yellow">
                Yellow
              </option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-2">
            {onDelete && (
              <button
                onClick={onDelete}
                className="px-4 py-2 rounded-lg bg-red-600/70 hover:bg-red-600"
              >
                Delete
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/15"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave({ title, start, end, color })}
              className="px-4 py-2 rounded-lg bg-blue-600/70 hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function toLocalTime(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function updateTime(iso: string, timeValue: string) {
  if (!iso) return "";
  const [hours, minutes] = timeValue.split(":").map(Number);
  const d = new Date(iso);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
}

function formatLockedDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default EventModal;