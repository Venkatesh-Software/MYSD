import { Avatar } from "@/components/team/member";
import { TestBadge } from "@/components/ui/bits";
import type { Settings } from "@/lib/types";

export function AdhyakshMessage({ settings }: { settings: Settings }) {
  const { adhyakshMessage: message, adhyakshName: name, adhyakshPhoto: photo } = settings;
  return (
    <div className="flex items-center gap-5 md:gap-8">
      <Avatar photo={photo} name={name ?? "अध्यक्ष"} size={96} />
      <div className="min-w-0">
        {message ? (
          <blockquote className="max-w-[40em] whitespace-pre-line font-title text-xl leading-relaxed">{message}</blockquote>
        ) : (
          <p className="text-muted">जिला अध्यक्ष का संदेश जल्द जोड़ा जाएगा <TestBadge /></p>
        )}
        {name && <p className="mt-3 font-title text-lg font-medium">{name}</p>}
        <p className="text-[15px] text-crimson">जिला अध्यक्ष</p>
      </div>
    </div>
  );
}
