"use client";

import clsx from "clsx";

const colorClass: Record<string, string> = {
  "accent.purple": "bg-accent-purple/70",
  "accent.blue": "bg-accent-blue/70",
  "accent.green": "bg-accent-green/70",
  "accent.red": "bg-accent-red/70",
  "accent.yellow": "bg-accent-yellow/70",
};

const EventCard = ({
  event,
  onEdit,
}: {
  event: {
    _id: string;
    title: string;
    start: string;
    end: string;
    color?: string;
  };
  onEdit: () => void;
}) => {
  const start = new Date(event.start);
  const end = new Date(event.end);

  const slotHeight = 64;
  const extraOffsetPerHour = 8;
  const fixedOffset = 40;

  const startHour = start.getHours() + start.getMinutes() / 60;
  const endHour = end.getHours() + end.getMinutes() / 60;

  const top = startHour * slotHeight + startHour * extraOffsetPerHour + fixedOffset;
  const height =
    Math.max(1, endHour - startHour) * slotHeight +
    Math.max(0, endHour - startHour) * extraOffsetPerHour;

  return (
    <button
      style={{ top, height }}
      onClick={onEdit}
      className={clsx(
        "absolute left-1 right-1 rounded-xl sm:rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-white shadow-lg pointer-events-auto space-y-2",
        colorClass[event.color || "accent.purple"]
      )}
    >
      <div className="font-medium truncate">{event.title}</div>
      <div className="text-[10px] sm:text-xs opacity-80">
        {start.toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        })}{" "}
        –{" "}
        {end.toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </button>
  );
};

export default EventCard;
