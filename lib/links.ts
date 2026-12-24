import type { Member, Settings } from "./types";

export const HELP_MESSAGE =
  "जय महेश! मैं अभी धाराशिव जिले में हूँ और मुझे मदद चाहिए। नाम: ___ स्थान: ___ ज़रूरत: ___";

export const HELPLINE_SOON = "हेल्पलाइन नंबर जल्द जोड़ा जाएगा";

export const telLink = (mobile: string) => `tel:+91${mobile}`;
export const waLink = (number: string, message: string) =>
  `https://wa.me/91${number}?text=${encodeURIComponent(message)}`;
export const waShareLink = (title: string, url: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;

export const missingNumberText = (m: Member) =>
  m.isTest ? "TEST डेटा: यह असली नंबर नहीं है" : "नंबर जल्द जोड़ा जाएगा";

/** Only the links that are set in settings. */
export const socialLinks = (s: Settings) =>
  [
    { href: s.whatsappChannel, icon: "whatsapp", label: "WhatsApp चैनल" },
    { href: s.instagram, icon: "instagram", label: "Instagram" },
    { href: s.facebook, icon: "facebook", label: "Facebook" },
  ].filter((x) => x.href);
