import type { Member, TalukaSlug } from "./types";

export const talukas: readonly { slug: TalukaSlug; name: string }[] = [
  { slug: "dharashiv", name: "धाराशिव" },
  { slug: "tuljapur", name: "तुळजापूर" },
  { slug: "omerga", name: "उमरगा" },
  { slug: "lohara", name: "लोहारा" },
  { slug: "kalamb", name: "कळंब" },
  { slug: "bhoom", name: "भूम" },
  { slug: "paranda", name: "परंडा" },
  { slug: "washi", name: "वाशी" },
];

export const talukaName = (slug?: TalukaSlug) => talukas.find((t) => t.slug === slug)?.name ?? "";

/** Accepts the slug, the Devanagari name, or sheet text such as "Omerga (Umarga)". */
export function parseTaluka(value: string): TalukaSlug | undefined {
  const v = value.trim().toLowerCase();
  if (!v) return undefined;
  return talukas.find((t) => t.name === v || v.split(/[^a-z]+/).includes(t.slug))?.slug;
}

/** People to show for one taluka: its own team, then its representative in the district team. */
export const talukaContacts = (members: Member[], slug: TalukaSlug) => {
  const here = members.filter((m) => m.taluka === slug);
  return [
    ...here.filter((m) => m.group === "taluka"),
    ...here.filter((m) => m.group === "district" && m.section === "तालुका प्रतिनिधि"),
  ];
};
