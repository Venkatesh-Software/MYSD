# MYSD website: build brief for Claude Code

You are building a real website for **धाराशिव जिल्हा माहेश्वरी युवा संगठन** (Dharashiv Jilha Maheshwari Yuva Sangathan, short name **MYSD**). I am Rishikesh Mundada (call me Shyam ji), a Next.js and TypeScript developer. Read this whole file, reply with your plan in a few lines, then start building step by step. Ask me before any big decision.

## 1. What the site is for
Someone is in Dharashiv district (formerly Osmanabad, Maharashtra) and needs help: a local contact, guidance, support on a trip to Tuljapur, anything. They open the site on a phone, pick their taluka, and call or WhatsApp the nearest Maheshwari Yuva Sangathan office bearer in one tap. A general WhatsApp helpline button is always visible.

Second job: a team directory of the district office bearers, like the Latur district page at https://maheshwariconnect.com/t/yuva-sangathan (photo cards with name, post, town, call and WhatsApp buttons, grouped by post, with search).

## 2. Decisions already made (do not change)
1. Name: धाराशिव जिल्हा माहेश्वरी युवा संगठन, written exactly like this everywhere.
2. Our own Next.js site, not on MaheshwariConnect.
3. Domain: **mysd.zenwebx.com**. The help and team section lives under **/sampark**.
4. The root page `/` will be the main page (events, activities, news). Its full brief comes in a second prompt after research on 24 Dec. For now build only a simple temporary home (section 6).
5. Logo: only the Mahesh chinh (file `assets/mahesh_chinh.png`). No other logo until the district sends an official one.
6. Phone numbers appear only for people whose `showPhone` is true (the list sender decides).
7. Colour rule: no pink anywhere. Saffron replaces the pink glow that the Latur page uses.
8. No dashes or em dashes in any visible text on the site.

## 3. Files I am giving you
1. `assets/mahesh_chinh.png`: the Mahesh chinh (Shivling, trishul, lotus, leaves सेवा त्याग सदाचार). Use on a white circle, never stretched or recoloured.
2. `reference/sampark_preview.html`: a working single file prototype of /sampark (help page and team page) that the client already liked. Open it in a browser and match its layout, wording and behaviour. Rebuild it properly in Next.js; do not paste it in.
3. `data/team_template.csv`: the sheet layout the sangathan will fill (50 rows in Latur's section order).

## 4. Stack
1. Next.js (App Router, latest stable), TypeScript strict, Tailwind CSS.
2. Fonts with `next/font/google`: **Lora** (600, 700) for names and titles, **Nunito** (400 to 800) for English text and buttons, **Noto Sans Devanagari** (400, 500, 700) for Hindi and Marathi.
3. Static pages, no database, no login. Data from a local TypeScript file now; later from a Google Sheet published as CSV (section 8).
4. `<html lang="hi">`. Hosting: Vercel Hobby (free) with the custom domain; visitors never see a vercel.app link.
5. Keep dependencies small. Ask me before adding any package beyond Next, React, Tailwind and a CSV parser.

## 5. Routes
```
/                         temporary home (section 6), later the main page
/sampark                  help page: hero, helpline, taluka picker, tiles, structure
/sampark/team             team directory with search and filters
/sampark/taluka/[slug]    one taluka's contacts (good for sharing on WhatsApp)
```

## 6. Temporary home `/`
Small and clean: Mahesh chinh, the org name, the line "सेवा · त्याग · सदाचार", and two buttons: "संपर्क करें" to /sampark and "हमारी टीम" to /sampark/team. A short note "पूरा मुख्य पृष्ठ जल्द" is fine. Do not invent events or news.

## 7. Page details (match `reference/sampark_preview.html`)

### Shared layout for /sampark pages
1. Sticky white header: Mahesh chinh (44 px, saffron ring), org name in Devanagari, small English line "Dharashiv Jilha Maheshwari Yuva Sangathan", menu: मुख्य पृष्ठ, हमारी टीम, तालुका संपर्क.
2. Demo ribbon at the very top, shown only while any member has `isTest: true`: "डेमो प्रीव्यू · TEST लिखी जानकारी नमूना है". Hide it automatically once all test rows are gone.
3. Footer: dark (#2A1612) with the org name and "सेवा · त्याग · सदाचार". Leave a footer credit line out until I confirm the wording.
4. On phones (below 820 px) a fixed bottom bar with two buttons: कॉल करें and WhatsApp (helpline).

### /sampark (help page)
1. Hero on a haldi to cream gradient: pill "जय महेश!", title "धाराशिव जिले में हैं और मदद चाहिए?", text "माहेश्वरी युवा संगठन आपकी मदद के लिए बस एक कॉल दूर है। अपने तालुके के पदाधिकारी से सीधे कॉल या WhatsApp पर संपर्क करें।", buttons "WhatsApp पर संपर्क करें" (green) and "कॉल करें" (crimson), the Mahesh chinh large on the right (on top on phones).
2. Section "आप किस तालुके में हैं?" with 8 taluka chips (list in section 9). Selecting one shows that taluka's contact cards (taluka team members). If none: "{taluka} तालुके के संपर्क जल्द जोड़े जाएंगे। तब तक ऊपर दिए हेल्पलाइन बटन से संपर्क करें।" Default selected: उमरगा.
3. Four tiles: हमारी टीम (to /sampark/team), तालुका संपर्क (scrolls to the picker), आयोजन (shows "जल्द"), संगठन संरचना (scrolls to structure).
4. Section "संगठन संरचना" as 4 numbered steps: अखिल भारतवर्षीय माहेश्वरी युवा संगठन, महाराष्ट्र प्रदेश माहेश्वरी युवा संगठन, धाराशिव जिल्हा माहेश्वरी युवा संगठन (highlighted), 8 तालुका माहेश्वरी युवा संगठन.

### /sampark/team
1. Header like Latur's: Mahesh chinh, org name, title "हमारी टीम", subtitle "Meet the Team", chips "कार्यकाल 2026 से 2029" (mark TEST until the term is confirmed) and member count, buttons "WhatsApp पर शेयर करें" and "लिंक कॉपी करें".
2. Search box "नाम, शहर या पद से खोजें" (matches name, post, taluka in Devanagari or English).
3. Filter chips: सभी, जिला टीम, तालुका टीम.
4. Sections in the order the data gives, each with a centred heading between two thin lines, then a grid of cards (2 per row on phones, 4 on laptop).
5. Member card: round photo (or a silhouette) with saffron ring, name (Lora), post in crimson, taluka/town, call and WhatsApp icon buttons. Test rows get a yellow "TEST" badge and a gold top border.

### /sampark/taluka/[slug]
Taluka name, its contact cards, helpline buttons, link back to /sampark. Generate all 8 statically.

## 8. Data
```ts
// lib/types.ts
export type TalukaSlug = "dharashiv" | "tuljapur" | "omerga" | "lohara" | "kalamb" | "bhoom" | "paranda" | "washi";
export type Member = {
  id: string;
  name: string;            // as the person writes it in English, e.g. "Kunal Ladda"
  post: string;            // Devanagari, e.g. "अध्यक्ष"
  section: string;         // section heading, e.g. "धाराशिव जिल्हा माहेश्वरी युवा संगठन"
  group: "district" | "taluka";
  taluka: TalukaSlug;
  town?: string;
  mobile?: string;         // 10 digits, no +91
  whatsapp?: string;       // if different from mobile
  showPhone: boolean;      // consent from the person
  photo?: string;          // /members/kunal_ladda.webp
  isTest?: boolean;
  order: number;
};
```
1. Seed `data/members.ts` with the 2 real people and the test rows exactly like the prototype:
   Real (taluka team, उमरगा तालुका माहेश्वरी युवा संगठन): Kunal Ladda, अध्यक्ष; Raman Mundada, सचिव. No phone numbers yet, so `showPhone: false`.
   Test: Test Member 1 to 10 in the district team (अध्यक्ष, सचिव, कोषाध्यक्ष, संगठन मंत्री, उपाध्यक्ष ×2, सह सचिव, सांस्कृतिक मंत्री, क्रीड़ा मंत्री, आईटी मंत्री), Test Member 11 and 12 for तुळजापूर (अध्यक्ष, सचिव), Test Member 13 for कळंब (अध्यक्ष). All `isTest: true`, no phone numbers.
2. Write `lib/sheet.ts` that can read the Google Sheet as CSV from `process.env.SHEET_CSV_URL` (columns as in `data/team_template.csv`) with `revalidate: 3600`, and falls back to `data/members.ts` when the variable is missing or the fetch fails. Rows with an empty name are skipped.
3. `config/site.ts`: `helplineWhatsApp: null`, `helplineCall: null`, `siteUrl: "https://mysd.zenwebx.com"`.

## 9. Talukas (slug, display name)
```
dharashiv  धाराशिव
tuljapur   तुळजापूर
omerga     उमरगा
lohara     लोहारा
kalamb     कळंब
bhoom      भूम
paranda    परंडा
washi      वाशी
```

## 10. Buttons and links
1. Call: `tel:+91{mobile}`. WhatsApp: `https://wa.me/91{number}?text={message}`.
2. Helpline WhatsApp message (URL encoded): "जय महेश! मैं अभी धाराशिव जिले में हूँ और मुझे मदद चाहिए। नाम: ___ स्थान: ___ ज़रूरत: ___"
3. When a number is missing or `showPhone` is false, the button stays visible but shows a small toast instead of dialing: "नंबर जल्द जोड़ा जाएगा" (real people), "TEST डेटा: यह असली नंबर नहीं है" (test rows), "हेल्पलाइन नंबर जल्द जोड़ा जाएगा" (helpline).
4. Share: `https://wa.me/?text=` with the page title and URL. Copy link: `navigator.clipboard.writeText` with a toast "लिंक कॉपी हो गया".

## 11. Design system
```
crimson   #B00C15   buttons, posts, links
maroon    #7D0910   dark accents
saffron   #F2A900   rings, focus outline, highlights
haldi     #FDE7B8   hero wash
cream     #FFF7EC   page background
ink       #2A2421   text
muted     #7B6B63   small text
line      #EEDFCF   borders
whatsapp  #1FA855   WhatsApp buttons only
test      #FFF1C2 background, #8A5A00 text   TEST badge and ribbon
```
1. Radius: cards 16, buttons 14, chips fully round. Spacing in steps of 4.
2. Sizes: page title 30 to 48, section heading 20, name 16, body 16, nothing below 13.
3. Tap targets at least 44 px; main buttons 50 px. Visible saffron focus ring.
4. Photos: square, face centred, 400 px WebP in `public/members/`.
5. Always light theme (the org colours carry the look).

## 12. Quality bar
1. Mobile first; check at 360, 390 and 1280 px. No sideways scroll.
2. Lighthouse 90+ on mobile for performance, accessibility, SEO.
3. Metadata: title "धाराशिव जिल्हा माहेश्वरी युवा संगठन | MYSD", description in Hindi, Open Graph image made with `next/og` (Mahesh chinh plus org name on cream) so WhatsApp shares look right.
4. While any test data is live, set `robots: noindex`.
5. Every Hindi and Marathi word spelled exactly as in this file and the prototype. No dashes in visible copy.
6. Privacy: never add phone numbers without `showPhone: true`. Never use any family or member list from me other than the team sheet.

## 13. Build order
1. Scaffold the project, Tailwind theme tokens, fonts, shared layout.
2. Data layer (types, seed, sheet loader).
3. /sampark, then /sampark/team, then /sampark/taluka/[slug], then the temporary home.
4. Test every button, filter, search and taluka chip; fix anything broken and tell me the cause.
5. Deploy steps for me: push to GitHub, import in Vercel, add the domain `mysd.zenwebx.com`, then add a DNS **CNAME** record `mysd` pointing to `cname.vercel-dns.com` where zenwebx.com's DNS is managed. HTTPS comes on by itself.

## 14. How to work with me
Short updates, one step at a time, show me what changed. When something breaks, explain the root cause, not just the patch. If anything here is unclear, ask a short question before building.
