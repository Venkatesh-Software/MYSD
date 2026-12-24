# MYSD website: full build brief for Claude Code (home page plus /sampark)

You are building a real website for **धाराशिव जिल्हा माहेश्वरी युवा संगठन** (Dharashiv Jilha Maheshwari Yuva Sangathan, short name **MYSD**), the district youth body of the Maheshwari community in Dharashiv district (formerly Osmanabad), Maharashtra. I am Rishikesh Mundada (call me Shyam ji), a Next.js and TypeScript developer. This file replaces any earlier MYSD prompt. Read all of it, reply with your plan in a few lines, then build step by step. Ask me before any big decision.

> **Changes decided after this brief (these win over the text below):**
> 1. This is an information site only. No joining: the /judiye page, the जुड़िए band and every "संगठन से जुड़ें" button are removed. Social icons sit in the footer.
> 2. The home heading is the name itself: धाराशिव जिल्हा माहेश्वरी युवा संगठन.
> 3. संगठन संरचना: all four steps look the same. No highlighted row, because it read as a selected option.
> 4. No demo ribbon. TEST rows keep a small TEST mark and the site stays noindex.
> 5. Quieter design: titles in Tiro Devanagari Hindi at normal weight, nothing bolder than 600, thin lines instead of boxes and pills, no patterns. Radius cards 12, buttons 10. Buttons 46 px. WhatsApp green is #15803d for readable text.

## 1. What the site is for
1. **Help first.** Someone in Dharashiv district needs help (a local contact, guidance, support on a trip to Tuljapur, anything). On a phone they pick their taluka and call or WhatsApp the nearest office bearer in one tap. A general WhatsApp helpline button is always visible.
2. **Show the sangathan.** The home page tells visitors what MYSD does: upcoming events, seva work, photos, the team, how the body is structured, and how a young Maheshwari can join.

## 2. Decisions already made (do not change)
1. Name: धाराशिव जिल्हा माहेश्वरी युवा संगठन, written exactly like this everywhere.
2. Our own Next.js site, not on MaheshwariConnect.
3. Domain **mysd.zenwebx.com**. Root `/` is the main home page. The help and team directory lives under **/sampark**.
4. Logo: only the Mahesh chinh (`assets/mahesh_chinh.png` from my handover folder). No other logo until the district sends an official one. Never stretch or recolour it; show it on a white circle.
5. Phone numbers appear only for people whose `showPhone` is true.
6. Real data so far: only Omerga (उमरगा) taluka Yuva Adhyaksh **Kunal Ladda** and Sachiv **Raman Mundada**. Everything else is TEST data, clearly marked.
7. Colour rule: no pink anywhere.
8. No dashes or em dashes in any visible text on the site.
9. Never invent real events, dates, numbers, quotes or achievements. Sample content is allowed only with `isTest: true` and a TEST badge.

## 3. Files I give you (from my handover folder, if present)
1. `assets/mahesh_chinh.png`: the Mahesh chinh (Shivling, trishul, lotus, सेवा त्याग सदाचार).
2. `reference/sampark_preview.html`: a working single file prototype of /sampark that the client liked. Match its layout, wording and behaviour, rebuilt properly in Next.js.
3. `data/team_template.csv`: the team sheet layout.
If a file is missing, ask me for it; do not invent a logo.

## 4. Stack
1. Next.js (App Router, latest stable), TypeScript strict, Tailwind CSS.
2. Fonts with `next/font/google`: **Lora** (600, 700) for titles and names, **Noto Sans Devanagari** (400, 500, 700) for Hindi and Marathi, **Nunito** (400 to 800) for English and buttons.
3. Static pages, no database, no login. Content from a Google Sheet published as CSV, with local JSON or TS fallback (section 9).
4. `<html lang="hi">`. Hosting on Vercel Hobby (free) with the custom domain.
5. Keep dependencies small. Ask before adding any package beyond Next, React, Tailwind and a small CSV parser.

## 5. Routes (sitemap)
```
/                          home page (section 6)
/aayojan                   all events: upcoming first, then past
/aayojan/[slug]            one event: details, photos, share, add to calendar
/gallery                   photo albums by event
/sangathan                 about, objectives, structure, adhyaksh message
/judiye                    join the sangathan (form that opens WhatsApp)
/sampark                   help page: hero, helpline, taluka picker, tiles, structure
/sampark/team              team directory with search and filters
/sampark/taluka/[slug]     one taluka's contacts (8 static pages)
```
Header menu (Devanagari): मुख्य पृष्ठ, आयोजन, सेवा कार्य (scrolls to the home seva section), गैलरी, हमारी टीम, संपर्क. On phones it becomes a menu sheet.

## 6. Home page `/` section by section
1. **Demo ribbon** at the very top while any content row has `isTest: true`: "डेमो प्रीव्यू · TEST लिखी जानकारी नमूना है". Hides itself when no test rows remain.
2. **Sticky header**: Mahesh chinh (44 px, saffron ring), org name, small English line "Dharashiv Jilha Maheshwari Yuva Sangathan", menu.
3. **Hero** on a haldi to cream gradient: pill "जय महेश!", title "धाराशिव जिले के माहेश्वरी युवाओं का संगठन", line "सेवा · त्याग · सदाचार", short text "आठ तालुकों के माहेश्वरी युवा एक साथ: सेवा कार्य, सांस्कृतिक आयोजन और ज़रूरत में एक दूसरे का साथ।", buttons "मदद चाहिए? संपर्क करें" (crimson, to /sampark) and "संगठन से जुड़ें" (white, to /judiye). The Mahesh chinh large on the right (on top on phones). Under the buttons, a small card for the next upcoming event (title, date, place) linking to it; hide it if there is none.
4. **Quick help strip** (white band): text "धाराशिव जिले में हैं और मदद चाहिए?", a taluka select that goes to /sampark/taluka/[slug], and a green "WhatsApp हेल्पलाइन" button.
5. **आगामी आयोजन**: up to 3 event cards (photo or saffron pattern, date block, title, place and taluka, short line, buttons "विवरण देखें" and "कैलेंडर में जोड़ें" which downloads an .ics made in the browser). Link "सभी आयोजन" to /aayojan. Empty state: "नए आयोजन जल्द घोषित होंगे".
6. **सेवा कार्य**: 6 tiles with simple line icons and one line each: रक्तदान शिविर, आरोग्य जांच शिविर, शिक्षा और करियर मार्गदर्शन, वृक्षारोपण, गोसेवा, यात्री सहायता (तुळजापूर दर्शन के लिए आने वालों की मदद). Tiles come from data so the sangathan can change them.
7. **अध्यक्ष का संदेश**: photo, name, post, 3 to 4 lines. Until real text arrives, show the block with a TEST badge and the text "जिला अध्यक्ष का संदेश जल्द जोड़ा जाएगा". Never write a fake quote.
8. **संख्या में**: only numbers the site can count itself: 8 तालुके, number of office bearers (from team data), number of events listed. No made up totals.
9. **फोटो गैलरी**: a sideways scroll snap strip of 6 to 10 photos with Previous and Next buttons and arrow keys, link to /gallery. Photos come from event albums.
10. **संगठन संरचना**: 4 steps: अखिल भारतवर्षीय माहेश्वरी युवा संगठन, महाराष्ट्र प्रदेश माहेश्वरी युवा संगठन, धाराशिव जिल्हा माहेश्वरी युवा संगठन (highlighted), 8 तालुका माहेश्वरी युवा संगठन.
11. **हमारी टीम preview**: 4 office bearer cards (real first, then test) and a button "पूरी टीम देखें" to /sampark/team.
12. **जुड़िए band** (crimson): "आप भी माहेश्वरी युवा संगठन से जुड़ें" with button to /judiye, plus icons for the sangathan WhatsApp channel, Instagram and Facebook, each shown only if its link is set in config.
13. **Footer** (dark #2A1612): Mahesh chinh, org name, सेवा · त्याग · सदाचार, quick links, helpline buttons, "© 2026 धाराशिव जिल्हा माहेश्वरी युवा संगठन". No developer credit until I confirm wording.
14. **Phone bottom bar** (below 820 px, fixed): कॉल करें and WhatsApp (helpline), on every page.

## 7. Other pages
1. **/aayojan**: filter chips सभी, आगामी, पिछले, and by taluka. Cards as on the home page. Past events show "फोटो देखें".
2. **/aayojan/[slug]**: cover, title, date and time, place with a Google Maps link (only if `mapUrl` is set), organiser taluka, description, contact person buttons (respecting `showPhone`), photo grid, "WhatsApp पर शेयर करें", "कैलेंडर में जोड़ें". Generate statically; add Event JSON LD.
3. **/gallery**: albums by event, each a grid; tap opens a simple lightbox with keyboard support. Images through `next/image`, WebP, lazy.
4. **/sangathan**: about MYSD (TEST text until real text arrives), objectives as 4 short points (सेवा, संस्कार, संगठन, सहयोग), the structure steps, the adhyaksh message block.
5. **/judiye**: form with नाम, मोबाइल, तालुका (select), उम्र, व्यवसाय or पढ़ाई. On submit (no server) it opens WhatsApp to the helpline number with a filled message: "जय महेश! मैं MYSD से जुड़ना चाहता/चाहती हूँ। नाम: … मोबाइल: … तालुका: … उम्र: … काम: …". If the helpline number is not set, show "हेल्पलाइन नंबर जल्द जोड़ा जाएगा". Nothing is stored.
6. **/sampark** pages: match `reference/sampark_preview.html`:
   1. /sampark hero: pill "जय महेश!", title "धाराशिव जिले में हैं और मदद चाहिए?", text "माहेश्वरी युवा संगठन आपकी मदद के लिए बस एक कॉल दूर है। अपने तालुके के पदाधिकारी से सीधे कॉल या WhatsApp पर संपर्क करें।", buttons "WhatsApp पर संपर्क करें" (green) and "कॉल करें" (crimson).
   2. Section "आप किस तालुके में हैं?" with 8 taluka chips, default उमरगा, showing that taluka's cards. Empty state: "{taluka} तालुके के संपर्क जल्द जोड़े जाएंगे। तब तक ऊपर दिए हेल्पलाइन बटन से संपर्क करें।"
   3. Four tiles: हमारी टीम, तालुका संपर्क, आयोजन (now links to /aayojan), संगठन संरचना.
   4. /sampark/team: header like Latur's MaheshwariConnect team page (Mahesh chinh, org name, "हमारी टीम", "Meet the Team", chips "कार्यकाल 2026 से 2029" with TEST until confirmed, member count), buttons "WhatsApp पर शेयर करें" and "लिंक कॉपी करें", search "नाम, शहर या पद से खोजें", filter chips सभी, जिला टीम, तालुका टीम, sections with a centred heading between two thin lines, card grid 2 per row on phones and 4 on laptop. Member card: round photo or silhouette with saffron ring, name (Lora), post in crimson, taluka or town, call and WhatsApp icon buttons, yellow TEST badge and gold top border for test rows.
   5. /sampark/taluka/[slug]: taluka name, its cards, helpline buttons, link back.

## 8. Buttons and links
1. Call: `tel:+91{mobile}`. WhatsApp: `https://wa.me/91{number}?text={encoded message}`.
2. Helpline message: "जय महेश! मैं अभी धाराशिव जिले में हूँ और मुझे मदद चाहिए। नाम: ___ स्थान: ___ ज़रूरत: ___"
3. When a number is missing or `showPhone` is false, the button stays visible and shows a small toast instead: "नंबर जल्द जोड़ा जाएगा" (real people), "TEST डेटा: यह असली नंबर नहीं है" (test rows), "हेल्पलाइन नंबर जल्द जोड़ा जाएगा" (helpline).
4. Share: `https://wa.me/?text=` with page title and URL. Copy link with `navigator.clipboard.writeText` and toast "लिंक कॉपी हो गया".
5. Add to calendar: build an .ics file in the browser (Asia/Kolkata).

## 9. Data
One Google Sheet with tabs **members**, **events**, **seva**, **gallery**, **settings**, each published to the web as CSV. URLs come from env vars `SHEET_MEMBERS_CSV`, `SHEET_EVENTS_CSV`, `SHEET_SEVA_CSV`, `SHEET_GALLERY_CSV`, `SHEET_SETTINGS_CSV`. Fetch with `revalidate: 3600`. If a variable is missing or a fetch fails, use the local seed files in `data/`. Skip rows with an empty name or title. Validate every row and log bad rows without crashing the build.

```ts
// lib/types.ts
export type TalukaSlug = "dharashiv" | "tuljapur" | "omerga" | "lohara" | "kalamb" | "bhoom" | "paranda" | "washi";
export type Member = {
  id: string; name: string; post: string; section: string;
  group: "district" | "taluka"; taluka: TalukaSlug; town?: string;
  mobile?: string; whatsapp?: string; showPhone: boolean;
  photo?: string; isTest?: boolean; order: number;
};
export type EventItem = {
  slug: string; title: string; date: string; endDate?: string; time?: string;
  place: string; taluka?: TalukaSlug; summary: string; description?: string;
  cover?: string; mapUrl?: string; contactIds?: string[]; isTest?: boolean;
};
export type SevaItem = { id: string; title: string; line: string; icon: string; order: number; isTest?: boolean };
export type Photo = { src: string; alt: string; eventSlug?: string; isTest?: boolean };
export type Settings = {
  helplineWhatsApp: string | null; helplineCall: string | null;
  whatsappChannel?: string; instagram?: string; facebook?: string;
  adhyakshMessage?: string; adhyakshName?: string; adhyakshPhoto?: string;
  termLabel: string; termConfirmed: boolean;
};
```

Seed data:
1. **Members**: Real, taluka team उमरगा तालुका माहेश्वरी युवा संगठन: Kunal Ladda, अध्यक्ष; Raman Mundada, सचिव; both `showPhone: false`, no numbers. Test: Test Member 1 to 10 in the district team (अध्यक्ष, सचिव, कोषाध्यक्ष, संगठन मंत्री, उपाध्यक्ष ×2, सह सचिव, सांस्कृतिक मंत्री, क्रीड़ा मंत्री, आईटी मंत्री), Test Member 11 and 12 for तुळजापूर (अध्यक्ष, सचिव), Test Member 13 for कळंब (अध्यक्ष). All `isTest: true`, no numbers.
2. **Events** (all `isTest: true`, titles start with "TEST:"): "TEST: महेश नवमी महोत्सव" (शोभायात्रा, रक्तदान शिविर, सम्मान समारोह), "TEST: रक्तदान शिविर, उमरगा", "TEST: करियर मार्गदर्शन शिविर", "TEST: दीपावली स्नेह मिलन", "TEST: बॉक्स क्रिकेट स्पर्धा". Use dates spread over 2027 so some are upcoming. Do not use real Mahesh Navami dates unless I confirm them.
3. **Seva**: the 6 tiles from section 6.6, `isTest: true` until the sangathan confirms.
4. **Gallery**: no real photos yet. Generate 6 simple saffron and cream SVG placeholders labelled "TEST फोटो".
5. **Settings**: helpline numbers null, termLabel "कार्यकाल 2026 से 2029", termConfirmed false, siteUrl "https://mysd.zenwebx.com".

## 10. Talukas (slug, display name)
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

## 11. Design system
```
crimson   #B00C15   main buttons, posts, links
maroon    #7D0910   dark accents, hovers
saffron   #F2A900   rings, focus outline, highlights (from the Mahesh chinh)
haldi     #FDE7B8   hero wash
cream     #FFF7EC   page background
ink       #2A2421   text
muted     #7B6B63   small text
line      #EEDFCF   borders
footer    #2A1612   footer and dark bands
whatsapp  #1FA855   WhatsApp buttons only
test      #FFF1C2 background, #8A5A00 text   TEST badge and ribbon
```
1. Radius: cards 16, buttons 14, chips fully round. Spacing in steps of 4.
2. Sizes: hero title 30 to 48, section title 24 to 32, card title 18, body 16, nothing below 13.
3. Tap targets at least 44 px; main buttons 50 px. Visible saffron focus ring.
4. Section rhythm: cream, white, cream bands; one crimson band (जुड़िए); dark footer.
5. Icons: one simple line icon set drawn inline as SVG. No emoji icons.
6. Photos: WebP, faces centred; member photos 400 px square in `public/members/`.
7. Always light theme.

## 12. Quality bar
1. Mobile first; check at 360, 390 and 1280 px. No sideways scroll.
2. Lighthouse 90+ on mobile for performance, accessibility, best practices, SEO.
3. Metadata per page; title pattern "{page} | धाराशिव जिल्हा माहेश्वरी युवा संगठन"; description in Hindi; Open Graph image from `next/og` (Mahesh chinh plus org name on cream) so WhatsApp shares look right. Organization JSON LD on home, Event JSON LD on event pages, `sitemap.ts` and `robots.ts`.
4. While any TEST data is live, set `robots: noindex` site wide.
5. Every Hindi and Marathi word spelled exactly as in this file. No dashes in visible copy.
6. Privacy: never show a phone number without `showPhone: true`. Never use any family or member list from me other than the team sheet. Never store form data.
7. Reduced motion respected; images have Hindi alt text.

## 13. Build order
1. Scaffold, Tailwind tokens, fonts, shared layout (ribbon, header, footer, bottom bar, toast).
2. Data layer: types, seeds, sheet loader with fallback.
3. /sampark, /sampark/team, /sampark/taluka/[slug].
4. Home page, section by section in the order above.
5. /aayojan and /aayojan/[slug], /gallery, /sangathan, /judiye.
6. SEO pieces, OG image, sitemap, robots.
7. Test every button, filter, search, taluka chip, form and share link; fix anything broken and tell me the root cause.
8. Deploy steps for me: push to GitHub (my Venkatesh Software account), import in Vercel, add domain `mysd.zenwebx.com`, then add a DNS **CNAME** record `mysd` pointing to `cname.vercel-dns.com` where zenwebx.com's DNS is managed. HTTPS comes on by itself.

## 14. How to work with me
Short updates, one step at a time, show what changed. When something breaks, explain the root cause, not just the patch. If anything here is unclear, ask a short question before building.
