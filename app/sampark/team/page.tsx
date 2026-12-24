import { TeamDirectory } from "@/components/team/directory";
import { ShareButtons, TestBadge } from "@/components/ui/bits";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("हमारी टीम", "धाराशिव जिल्हा माहेश्वरी युवा संगठन के जिला पदाधिकारी और तालुका टीम। नाम, शहर या पद से खोजें।", "/sampark/team");

export default async function Team() {
  const { members, settings } = await getData();
  const tests = members.filter((m) => m.isTest).length;
  return (
    <>
      <div className="wrap flex flex-col gap-6 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:pt-14">
        <div>
          <h1 className="page-title">हमारी टीम</h1>
          <p className="mt-1 text-muted">
            {settings.termLabel} {!settings.termConfirmed && <TestBadge />} · {members.length} सदस्य{tests > 0 && ` (${tests} TEST)`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ShareButtons title={`हमारी टीम | ${site.name}`} path="/sampark/team" />
        </div>
      </div>
      <TeamDirectory members={members} />
    </>
  );
}
