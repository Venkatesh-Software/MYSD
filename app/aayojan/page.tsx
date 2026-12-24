import { EventList } from "@/components/events/event_list";
import { PageHead } from "@/components/ui/bits";
import { getData } from "@/lib/data";
import { sortEvents, todayIST } from "@/lib/dates";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("आयोजन", "धाराशिव जिल्हा माहेश्वरी युवा संगठन के आगामी और पिछले आयोजन, आठों तालुकों से।", "/aayojan");

export default async function Events() {
  const { events } = await getData();
  return (
    <>
      <PageHead title="आयोजन" note="आठों तालुकों के आगामी और पिछले आयोजन" />
      <div className="wrap pb-14"><EventList {...sortEvents(events, todayIST())} /></div>
    </>
  );
}
