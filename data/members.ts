import type { Member, TalukaSlug } from "@/lib/types";

const DISTRICT = "धाराशिव जिल्हा माहेश्वरी युवा संगठन";

const test = (n: number, post: string, section: string, group: Member["group"], taluka: TalukaSlug): Member => ({
  id: `test_member_${n}`, name: `Test Member ${n}`, post, section, group, taluka,
  showPhone: false, isTest: true, order: n,
});

export const seedMembers: Member[] = [
  test(1, "अध्यक्ष", DISTRICT, "district", "dharashiv"),
  test(2, "सचिव", DISTRICT, "district", "tuljapur"),
  test(3, "कोषाध्यक्ष", DISTRICT, "district", "kalamb"),
  test(4, "संगठन मंत्री", DISTRICT, "district", "dharashiv"),
  test(5, "उपाध्यक्ष", "उपाध्यक्ष", "district", "bhoom"),
  test(6, "उपाध्यक्ष", "उपाध्यक्ष", "district", "paranda"),
  test(7, "सह सचिव", "सह पदाधिकारी", "district", "lohara"),
  test(8, "सांस्कृतिक मंत्री", "मंत्री", "district", "washi"),
  test(9, "क्रीड़ा मंत्री", "मंत्री", "district", "dharashiv"),
  test(10, "आईटी मंत्री", "मंत्री", "district", "tuljapur"),
  // Real people. Numbers stay out until they agree to show them.
  {
    id: "kunal_ladda", name: "Kunal Ladda", post: "अध्यक्ष", section: "उमरगा तालुका माहेश्वरी युवा संगठन",
    group: "taluka", taluka: "omerga", showPhone: false, order: 10.1,
  },
  {
    id: "raman_mundada", name: "Raman Mundada", post: "सचिव", section: "उमरगा तालुका माहेश्वरी युवा संगठन",
    group: "taluka", taluka: "omerga", showPhone: false, order: 10.2,
  },
  test(11, "अध्यक्ष", "तुळजापूर तालुका माहेश्वरी युवा संगठन", "taluka", "tuljapur"),
  test(12, "सचिव", "तुळजापूर तालुका माहेश्वरी युवा संगठन", "taluka", "tuljapur"),
  test(13, "अध्यक्ष", "कळंब तालुका माहेश्वरी युवा संगठन", "taluka", "kalamb"),
];
