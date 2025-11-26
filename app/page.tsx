"use client";

import { useState } from "react";
import CalendarHeader from "@/components/CalendarHeader";
import WeekGrid from "@/components/WeekGrid";

const Home = () => {
  const today = new Date();
  const [anchor, setAnchor] = useState<Date>(new Date());

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1600px] space-y-4">
        <CalendarHeader today={today} anchor={anchor} setAnchor={setAnchor} />
        <WeekGrid anchor={anchor} />
      </div>
    </div>
  );
};

export default Home;
