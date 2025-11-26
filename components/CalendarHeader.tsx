"use client";

import { useMemo } from "react";
import { startOfWeek, addDays } from "@/utils/date";

const CalendarHeader = ({
  today,
  anchor,
  setAnchor,
}: {
  today: Date;
  anchor: Date;
  setAnchor: (d: Date) => void;
}) => {
  const weekStart = useMemo(() => startOfWeek(anchor, 0), [anchor]);
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const label = `${days[0].toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  })} — ${days[6].toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  })}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl sm:text-2xl font-semibold">Calendar Web</h1>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setAnchor(addDays(anchor, -7))}
          className="cursor-pointer glass px-3 py-2 text-sm hover:bg-white/15"
          aria-label="Previous week"
        >
          ←
        </button>

        <div className="glass px-3 sm:px-4 py-2 text-xs sm:text-sm cursor-default">
          {label}
        </div>

        <button
          onClick={() => setAnchor(today)}
          className="cursor-pointer glass px-3 sm:px-4 py-2 text-sm text-blue-400 bg-blue-600/30 hover:bg-blue-600/40"
        >
          Today
        </button>

        <button
          onClick={() => setAnchor(addDays(anchor, 7))}
          className="cursor-pointer glass px-3 py-2 text-sm hover:bg-white/15"
          aria-label="Next week"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
