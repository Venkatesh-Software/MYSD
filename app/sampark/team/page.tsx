import { TeamDirectory } from "@/components/team/directory";
import { Chinh, ShareButtons, TestBadge } from "@/components/ui/bits";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("हमारी टीम", "धाराशिव जिल्हा माहेश्वरी युवा संगठन के जिला पदाधिकारी और तालुका टीम। नाम, शहर या पद से खोजें।", "/sampark/team");

export default async function Team() {
  const { members, settings } = await getData();
  const tests = members.filter((m) => m.isTest).length;
  const pill = "rounded-full border px-4 py-1 text-[15px]";
  return (
    <>
      <div className="bg-linear-to-b from-haldi to-cream px-4 pb-4 pt-8 text-center">
        <Chinh size={96} eager className="mx-auto p-1" />
        <p className="mt-3">{site.name}</p>
        <h1 className="font-title text-[clamp(30px,4vw,40px)] text-footer">हमारी टीम</h1>
        <p lang="en" className="font-latin font-semibold text-crimson">Meet the Team</p>
        <div className="my-4 flex flex-wrap justify-center gap-2">
          <span className={`${pill} border-crimson bg-crimson text-white`}>{settings.termLabel} {!settings.termConfirmed && <TestBadge />}</span>
          <span className={`${pill} border-line bg-white`}>{members.length} सदस्य{tests > 0 && ` · ${tests} TEST`}</span>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <ShareButtons title={`हमारी टीम | ${site.name}`} path="/sampark/team" />
        </div>
      </div>
      <TeamDirectory members={members} />
    </>
  );
}
