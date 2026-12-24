import type { SevaItem } from "@/lib/types";

export const seedSeva: SevaItem[] = [
  { id: "raktdan", title: "रक्तदान शिविर", line: "ज़रूरतमंद मरीज़ों के लिए रक्तदान", icon: "drop", order: 1, isTest: true },
  { id: "arogya", title: "आरोग्य जांच शिविर", line: "सबके लिए स्वास्थ्य जांच", icon: "heart", order: 2, isTest: true },
  { id: "shiksha", title: "शिक्षा और करियर मार्गदर्शन", line: "विद्यार्थियों को सही दिशा", icon: "book", order: 3, isTest: true },
  { id: "vriksha", title: "वृक्षारोपण", line: "हरा भरा धाराशिव जिला", icon: "tree", order: 4, isTest: true },
  { id: "goseva", title: "गोसेवा", line: "गोमाता की सेवा और देखभाल", icon: "cow", order: 5, isTest: true },
  { id: "yatri", title: "यात्री सहायता", line: "तुळजापूर दर्शन के लिए आने वालों की मदद", icon: "pin", order: 6, isTest: true },
];
