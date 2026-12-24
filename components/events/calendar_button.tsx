"use client";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { buildIcs } from "@/lib/ics";
import type { EventItem } from "@/lib/types";

export function CalendarButton({ event, className = "btn btn-white" }: { event: EventItem; className?: string }) {
  const download = () => {
    const file = new Blob([buildIcs(event, `${site.url}/aayojan/${event.slug}`)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.slug}.ics`;
    document.body.append(a);
    a.click();
    a.remove();
    // Some phones read the file a moment after the click.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };
  return (
    <button type="button" className={className} onClick={download}>
      <Icon name="calendar" />कैलेंडर में जोड़ें
    </button>
  );
}
