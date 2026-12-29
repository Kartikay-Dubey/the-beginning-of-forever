import { event } from "@/config/event";

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function downloadCalendarEvent() {
  const datePart = event.date.iso.replaceAll("-", "");
  const stamp = new Date().toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  const content = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//The Beginning of Forever//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${datePart}-kratarth-shreya-engagement@invitation.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Kolkata:${datePart}T120000`,
    `DTEND;TZID=Asia/Kolkata:${datePart}T160000`,
    `SUMMARY:${escapeIcs(`${event.couple.short} — ${event.type}`)}`,
    `LOCATION:${escapeIcs(event.venue.address)}`,
    `DESCRIPTION:${escapeIcs(`${event.type} at ${event.venue.address}, ${event.venue.time}.`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "kratarth-shreya-engagement-ceremony.ics";
  anchor.click();
  URL.revokeObjectURL(url);
}
