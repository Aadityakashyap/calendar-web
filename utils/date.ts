export const startOfWeek = (date = new Date(), weekStartsOn = 0) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date: Date, days: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const formatDayName = (date: Date) => {
  return date.toLocaleDateString(undefined, { weekday: "short" });
};

export const formatDay = (date: Date) => {
  return date.toLocaleDateString("en-US", { day: "2-digit", month: "short" });
};

export const hoursRange = (start = 7, end = 23) => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};
