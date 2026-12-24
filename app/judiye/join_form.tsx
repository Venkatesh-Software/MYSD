"use client";
import type { FormEvent } from "react";
import { Icon } from "@/components/ui/icons";
import { toast } from "@/components/ui/toast";
import { HELPLINE_SOON, waLink } from "@/lib/links";
import { talukas } from "@/lib/talukas";

/** Nothing is stored or sent to us: the form only writes a WhatsApp message. */
export function JoinForm({ helpline }: { helpline: string | null }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (!helpline) return toast(HELPLINE_SOON);
    const message = `जय महेश! मैं MYSD से जुड़ना चाहता/चाहती हूँ। नाम: ${v("name")} मोबाइल: ${v("mobile")} तालुका: ${v("taluka")} उम्र: ${v("age")} काम: ${v("work")}`;
    window.open(waLink(helpline, message), "_blank", "noopener,noreferrer");
  };
  const label = "grid gap-1.5 font-bold";
  return (
    <form onSubmit={submit} className="card grid max-w-xl gap-4 p-5 md:p-7">
      <label className={label}>नाम
        <input className="field font-normal" name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label className={label}>मोबाइल
        <input className="field font-normal" name="mobile" type="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" maxLength={10} title="10 अंकों का मोबाइल नंबर" placeholder="10 अंकों का नंबर" autoComplete="tel-national" />
      </label>
      <label className={label}>तालुका
        <select className="field font-normal" name="taluka" required defaultValue="">
          <option value="" disabled>तालुका चुनें</option>
          {talukas.map((t) => <option key={t.slug}>{t.name}</option>)}
        </select>
      </label>
      <label className={label}>उम्र
        <input className="field font-normal" name="age" type="number" inputMode="numeric" required min={10} max={99} />
      </label>
      <label className={label}>व्यवसाय या पढ़ाई
        <input className="field font-normal" name="work" required maxLength={100} />
      </label>
      <button type="submit" className="btn btn-whatsapp"><Icon name="whatsapp" />WhatsApp पर भेजें</button>
      <p className="text-sm text-muted">आपकी जानकारी इस साइट पर जमा नहीं होती। वह सीधे आपके WhatsApp संदेश में खुलती है।</p>
    </form>
  );
}
