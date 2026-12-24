import { Avatar } from "@/components/team/member";
import { TestBadge } from "@/components/ui/bits";
import type { Settings } from "@/lib/types";

export function AdhyakshMessage({ settings }: { settings: Settings }) {
  const { adhyakshMessage: message, adhyakshName: name, adhyakshPhoto: photo } = settings;
  return (
    <div className="card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left">
      <Avatar photo={photo} name={name ?? "अध्यक्ष"} size={112} />
      <div>
        {message ? (
          <blockquote className="whitespace-pre-line text-lg">{message}</blockquote>
        ) : (
          <p className="text-lg"><TestBadge /> जिला अध्यक्ष का संदेश जल्द जोड़ा जाएगा</p>
        )}
        {name && <p className="mt-3 font-title text-lg font-bold">{name}</p>}
        <p className="font-bold text-crimson">जिला अध्यक्ष</p>
      </div>
    </div>
  );
}
