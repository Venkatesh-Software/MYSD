export const site = {
  name: "धाराशिव जिल्हा माहेश्वरी युवा संगठन",
  nameEnglish: "Dharashiv Jilha Maheshwari Yuva Sangathan",
  shortName: "MYSD",
  motto: "सेवा · त्याग · सदाचार",
  /** The address the site is really served from. Set in next.config.ts. */
  url: process.env.SITE_URL ?? "https://mysd.zenwebx.com",
  description:
    "धाराशिव जिल्हा माहेश्वरी युवा संगठन। अपने तालुके के पदाधिकारी से कॉल या WhatsApp पर मदद लें और आयोजन, सेवा कार्य और टीम देखें।",
} as const;

export const structure = [
  "अखिल भारतवर्षीय माहेश्वरी युवा संगठन",
  "महाराष्ट्र प्रदेश माहेश्वरी युवा संगठन",
  site.name,
  "8 तालुका माहेश्वरी युवा संगठन",
] as const;
