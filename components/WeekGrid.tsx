"use client";

import { useEffect, useMemo, useState } from "react";
import {
  startOfWeek,
  addDays,
  hoursRange,
  formatDayName,
  formatDay,
} from "@/utils/date";
import EventModal from "./EventModal";
import EventCard from "./EventCard";
import { EventInput } from "@/utils/validate";

type Event = {
  _id: string;
  title: string;
  description?: string;
  start: string;
  end: string;
  color?: string;
  allDay?: boolean;
};

const WeekGrid = ({ anchor }: { anchor: Date }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [open, setOpen] = useState(false);
  const [editEvent, setEditEvent] = useState<Event | null>(null);

  const weekStart = useMemo(() => startOfWeek(anchor, 0), [anchor]);
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );
  const hours = hoursRange(0, 23);

  const todayIndex = days.findIndex(
    (d) =>
      d.getFullYear() === new Date().getFullYear() &&
      d.getMonth() === new Date().getMonth() &&
      d.getDate() === new Date().getDate()
  );

  const [expandedDay, setExpandedDay] = useState<number | null>(todayIndex);

  const fetchEvents = async () => {
    const start = weekStart.toISOString();
    const end = addDays(weekStart, 7).toISOString();
    const res = await fetch(`/api/events?start=${start}&end=${end}`);
    if (!res.ok) {
      console.log("Failed to fetch events", res.status);
      setEvents([]);
      return;
    }
    try {
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.log("Invalid JSON response", err);
      setEvents([]);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [weekStart.toISOString()]);

  const onCreate = (slot: { day: Date; hour: number }) => {
    const start = new Date(slot.day);
    start.setHours(slot.hour, 0, 0, 0);
    const end = new Date(start);
    end.setHours(start.getHours() + 1);

    setEditEvent({
      _id: "",
      title: "",
      start: start.toISOString(),
      end: end.toISOString(),
      color: "accent.purple",
    });
    setOpen(true);
  };

  const onEdit = (e: Event) => {
    setEditEvent(e);
    setOpen(true);
  };

  const onDelete = async (id: string) => {
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    await fetchEvents();
    setOpen(false);
  };

  const onSave = async (payload: Partial<EventInput>) => {
    if (!payload?.title?.trim()) return;

    const normalized = {
      ...payload,
      start:
        payload.start instanceof Date
          ? payload.start.toISOString()
          : payload.start,
      end:
        payload.end instanceof Date ? payload.end.toISOString() : payload.end,
    } as Partial<Event>;

    if (editEvent && editEvent._id) {
      await fetch(`/api/events/${editEvent._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized),
      });
    } else {
      await fetch(`/api/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized),
      });
    }

    setOpen(false);
    setEditEvent(null);
    await fetchEvents();
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2 sm:gap-3">
        <div className="hidden lg:flex flex-col w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 glass shrink-0">
          <div className="px-2 py-2 text-center border-b border-border/60 w-full">
            <div className="text-xs sm:text-sm text-white">Time</div>
          </div>
          <div className="space-y-2">
            {hours.map((h) => (
              <div
                key={h}
                className="h-16 border-t border-border/60 text-[10px] sm:text-xs text-gray-400 flex items-center justify-center"
              >
                {`${h}:00`}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-x-auto">
          <div className="gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-7 2xl:grid-cols-7 min-w-[320px] hidden lg:grid">
            {days.map((day, di) => {
              const dayEvents = events.filter((e) => {
                const s = new Date(e.start);
                return (
                  s.getFullYear() === day.getFullYear() &&
                  s.getMonth() === day.getMonth() &&
                  s.getDate() === day.getDate()
                );
              });

              const isToday =
                day.getFullYear() === new Date().getFullYear() &&
                day.getMonth() === new Date().getMonth() &&
                day.getDate() === new Date().getDate();

              return (
                <div
                  key={di}
                  className={`relative flex flex-col snap-start glass`}
                >
                  <div className={`px-2 py-2 text-center border-b ${isToday ? "border-blue-300" : "border-border/60"}`}>
                    <div
                      className={`text-xs sm:text-sm ${
                        isToday
                          ? "text-blue-400 font-semibold"
                          : "text-gray-300"
                      }`}
                    >
                      {formatDayName(day)}{" "}
                      <span
                        className={isToday ? "text-blue-400" : "text-white"}
                      >
                        {formatDay(day)}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-0 flex-1 space-y-2">
                    {hours.map((h) => (
                      <button
                        key={h}
                        className={`w-full h-16 border-t hover:bg-white/10 transition cursor-pointer border-border/60`}
                        onClick={() => onCreate({ day, hour: h })}
                        aria-label={`Create event at ${day.toDateString()} ${h}:00`}
                      />
                    ))}
                  </div>

                  <div className="absolute inset-0 z-10 pointer-events-none">
                    {dayEvents.map((e) => (
                      <EventCard
                        key={e._id}
                        event={e}
                        onEdit={() => onEdit(e)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:hidden space-y-2">
            {days.map((day, di) => {
              const isExpanded = expandedDay === di;

              const dayEvents = events.filter((e) => {
                const s = new Date(e.start);
                return (
                  s.getFullYear() === day.getFullYear() &&
                  s.getMonth() === day.getMonth() &&
                  s.getDate() === day.getDate()
                );
              });

              const isToday =
                day.getFullYear() === new Date().getFullYear() &&
                day.getMonth() === new Date().getMonth() &&
                day.getDate() === new Date().getDate();

              return (
                <div key={di} className="glass rounded-lg overflow-hidden">
                  <button
                    className="w-full px-4 py-2 text-left border-b border-border/60"
                    onClick={() => setExpandedDay(isExpanded ? null : di)}
                  >
                    <span
                      className={`text-sm ${
                        isToday ? "text-blue-400" : "text-gray-300"
                      }`}
                    >
                      {formatDayName(day)}{" "}
                      <span
                        className={isToday ? "text-blue-400" : "text-white"}
                      >
                        {formatDay(day)}
                      </span>
                    </span>
                  </button>

                  <div
                    className={`transition-[max-height] duration-300 ease-in-out overflow-hidden ${
                      isExpanded ? "max-h-[2000px] space-y-2" : "max-h-0"
                    }`}
                  >
                    {hours.map((h) => (
                      <div key={h} className="flex">
                        <div className="w-16 flex items-center justify-center text-[10px] text-gray-400 border-t border-border/60 sm:hidde">
                          {`${h}:00`}
                        </div>
                        <button
                          className="flex-1 h-16 border-t border-border/60 hover:bg-white/10 transition cursor-pointer"
                          onClick={() => onCreate({ day, hour: h })}
                          aria-label={`Create event at ${day.toDateString()} ${h}:00`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="absolute inset-0 z-10 pointer-events-none">
                    {dayEvents.map((e) => (
                      <EventCard
                        key={e._id}
                        event={e}
                        onEdit={() => onEdit(e)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <EventModal
        open={open}
        event={editEvent}
        onClose={() => {
          setOpen(false);
          setEditEvent(null);
        }}
        onDelete={editEvent?._id ? () => onDelete(editEvent!._id) : undefined}
        onSave={onSave}
      />
    </div>
  );
};

export default WeekGrid;
