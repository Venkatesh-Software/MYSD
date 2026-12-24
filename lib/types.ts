export type TalukaSlug =
  | "dharashiv" | "tuljapur" | "omerga" | "lohara"
  | "kalamb" | "bhoom" | "paranda" | "washi";

export type Member = {
  id: string;
  name: string;
  post: string;
  section: string;
  group: "district" | "taluka";
  /** Missing only for state level or advisory posts that have no taluka in the sheet. */
  taluka?: TalukaSlug;
  town?: string;
  /** 10 digits. The loader removes numbers unless showPhone is true, so they never reach the browser. */
  mobile?: string;
  /** Set only if different from mobile. An empty string means "not on WhatsApp". */
  whatsapp?: string;
  showPhone: boolean;
  photo?: string;
  isTest?: boolean;
  order: number;
};

export type EventItem = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  endDate?: string;
  /** 24 hour HH:MM */
  time?: string;
  /** Leave out until the venue is confirmed; pages then say it will be announced. */
  place?: string;
  taluka?: TalukaSlug;
  summary: string;
  description?: string;
  cover?: string;
  mapUrl?: string;
  contactIds?: string[];
  isTest?: boolean;
};

export type SevaItem = { id: string; title: string; line: string; icon: string; order: number; isTest?: boolean };

export type Photo = { src: string; alt: string; eventSlug?: string; isTest?: boolean };

export type Settings = {
  helplineWhatsApp: string | null;
  helplineCall: string | null;
  whatsappChannel?: string;
  instagram?: string;
  facebook?: string;
  adhyakshMessage?: string;
  adhyakshName?: string;
  adhyakshPhoto?: string;
  aboutText?: string;
  termLabel: string;
  termConfirmed: boolean;
};

export type SiteData = {
  members: Member[];
  events: EventItem[];
  seva: SevaItem[];
  gallery: Photo[];
  settings: Settings;
  hasTest: boolean;
};
