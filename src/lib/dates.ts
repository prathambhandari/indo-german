import { format } from "date-fns";

export function formatDate(date: Date | string) {
  return format(new Date(date), "d MMMM yyyy");
}

export function formatDay(date: Date | string) {
  return format(new Date(date), "EEEE — d MMMM");
}

export function formatTime(time: string) {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const suffix = hour >= 12 ? "PM" : "AM";
  const twelve = hour % 12 || 12;
  return `${twelve}:${minutes} ${suffix}`;
}

export function toDateInput(date?: Date | string | null) {
  if (!date) return "";
  return format(new Date(date), "yyyy-MM-dd");
}

export function toDateTimeInput(date?: Date | string | null) {
  if (!date) return "";
  return format(new Date(date), "yyyy-MM-dd'T'HH:mm");
}

export function dateKey(date: Date | string) {
  return format(new Date(date), "yyyy-MM-dd");
}
