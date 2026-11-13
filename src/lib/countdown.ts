import { CalendarItem } from "../types/data";

export interface CalendarEventStatus {
  date: string;
  event: string;
  daysRemaining: number;
  isPast: boolean;
  isToday: boolean;
  statusLabel: string;
  isSuperseded: boolean;
}

export function getCalendarEventStatuses(
  items: CalendarItem[],
  currentDateOverride?: Date
): CalendarEventStatus[] {
  const now = currentDateOverride ? new Date(currentDateOverride) : new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return items.map((item) => {
    const isSuperseded = item.event.toLowerCase().includes("superseded");
    const [year, month, day] = item.date.split("-").map(Number);
    const targetDate = new Date(year, month - 1, day);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    const isPast = diffDays < 0;
    const isToday = diffDays === 0;

    let statusLabel = "";
    if (isSuperseded) {
      statusLabel = "Superseded";
    } else if (isPast) {
      statusLabel = `${Math.abs(diffDays)}d ago (Passed)`;
    } else if (isToday) {
      statusLabel = "Today";
    } else {
      statusLabel = `${diffDays}d remaining`;
    }

    return {
      date: item.date,
      event: item.event,
      daysRemaining: diffDays,
      isPast,
      isToday,
      statusLabel,
      isSuperseded,
    };
  });
}
