# Mais60 Design System

Mais60 is a **Brazilian network of geriatric clinics** — 100% of their patients are over 60 years old. They operate units across Belo Horizonte / Betim (Minas Gerais) and the brand tone is **calm, serene, and informative**, written in **Brazilian Portuguese**, addressed to elderly patients and their families.

This design system supports a **website redesign** (mais60saude.com.br). Before this file, no design system existed.

## Sources

- **Brand manual** — `uploads/brandbook.pdf` (*Brandbook Mais 60 v1.0, abril 2022*, 54 pp). The authoritative source. Everything below is reconciled to it.
- **Official logos** — `assets/logo-mais60-roxo.png` (positive) and `assets/logo-mais60-branco.png` (negative, for dark/photo backgrounds).
- **Fonts** — full Poppins family shipped locally in `fonts/` (Thin→Black + italics).
- **Reference posts** — 5 real Instagram posts from the profile (see `Templates de Post.html`, which recreates their styles as reusable templates).
- **Figma** (virtual) — the current 1920w desktop homepage (`WLight1920`); preserved at `source/WLight1920.jsx`.
- **Live site** (tone reference): https://mais60saude.com.br/

---

## Index

| File / folder | What's in it |
|---|---|
| `README.md` | This file — brand, content & visual foundations, iconography |
| `SKILL.md` | Cross-compatible Agent Skill definition |
| `colors_and_type.css` | CSS variables (colors, spacing, radii, shadows) + semantic type classes |
| `assets/` | Official logos, hero imagery, service photos, purple SVG icons |
| `fonts/` | Poppins family (local, all weights + italics) |
| `preview/` | Design System tab cards (colors, type, components, brand) |
| `ui_kits/website/` | High-fidelity website UI kit — homepage, schedule, unit, contact |
| `ui_kits/posts/` | Social-post decorative system (`posts.css`) + image-slot component |
| `Templates de Post.html` | **Ready-to-use Instagram post templates** (drag-drop your photos) |
| `source/` | Original pseudocode from the Figma for reference |

---

## Content Fundamentals

**Voice.** Warm, calm, and matter-of-fact. The brand speaks TO the patient and their family — never at them. It's informative, never clinical; friendly, never cute. Because the audience is 60+, copy is **plain-spoken, unhurried, and free of jargon**.

**Language.** Brazilian Portuguese throughout. Sentences are short. Questions are used to open sections with empathy ("*Procurando por um especialista para seu familiar?*"). Exclamation points appear sparingly, and only on genuinely warm greetings ("*Bem-vindo à mais60*").

**Person.** Mostly **você** (informal singular "you"). The brand uses "nossa" / "nossos" possessives to build belonging: *"nossas unidades"*, *"nosso pacote de cuidados"*. First person ("nós"/"acolhemos") is reserved for warm, brand-defining moments ("*Acolhemos com amor*").

**Casing.** Sentence case for headings. All-caps is reserved for section eyebrows — three words max: **ASSISTÊNCIA**, **TECNOLOGIA**, **EDUCAÇÃO** — set in bold Poppins with wide tracking on a turquoise tile. The logo wordmark `mais60` is always **lowercase**.

**Numerals.** The "60" in the logo is visually heavier than "mais" — a deliberate visual pun on the demographic. Age ranges use "+60" colloquially ("*público +60*"). Phone format: `(31) 2513-0552`. Dates: `DD/MM/YYYY` (Brazilian).

**Tone exemplars** (from the actual site, verbatim):
- Warm invitation: *"Cuide da sua saúde com a mais60"*, *"Acolhemos com amor"*
- Matter-of-fact reassurance: *"Entregamos a melhor experiência para o paciente, sua família e o cuidador."*
- Strong value statement: *"Sem limite de consultas ou coparticipação."* (the ONE place bold 26px type is used)
- Empathetic question hook: *"Procurando por um especialista para seu familiar?"*
- Clear CTAs: *"Quero Contratar"*, *"Falar com Consultor"*, *"Sou Paciente"*, *"Quero saber como funciona"*

**Emoji?** **No.** The brand uses zero emoji. The only emoji-like glyphs in the Figma are Font Awesome icons (map pin, clock, phone) inside cards, not as content. Do not add emoji to Mais60 copy.

**Filler to avoid.** No playful exclamations, no urgency ("agora!", "só hoje!"), no hype adjectives ("incrível", "revolucionário"). No slogans above the content — let the services speak.

---

## Visual Foundations

**Palette (official, Brandbook §4.4 — six colors).**
- **Purple is the anchor.** `#430593` (R67 G5 B147) is THE brand purple — logo, dominant backgrounds, cards. Darker stops (`#380579`, `#2E0466`) build the signature purple gradient used on posts. The legacy web action-purple (`#6430A6`) is kept as `--m60-purple-600` for the existing site.
- **Green is the primary accent.** `#27CC95` (R39 G204 B149) — CTAs, highlight pills behind words, inline emphasis text, accent squares, dotted circles.
- **Orange / Blue / Amber are the supporting accent trio.** `#FB5C3D` (orange), `#06AAFC` (blue), `#FFA300` (amber). They appear mostly as small **rounded accent squares** in clusters and as occasional highlights — never as large fills. (Earlier draft called orange "rare"; the manual lists it as a full palette member.)
- **`#E8F3F5`** is the official quiet cool tint for soft backgrounds.
- **Neutrals** still do the quiet work on the website: body `#7A7A7A`, headings `#111518`, surfaces `#F9FAFB`/`#F2F2F2`.
- **Proportion:** purple dominates, green accents, the trio punctuates. Keep it that way.

**Typography (official, §4.6).**
- **Primary: Poppins** for headings, titles and body. Now shipped locally in `fonts/` (no CDN).
- **Fallback: Montserrat** — only for legacy apps where Poppins is unavailable (Word etc.). Set as the CSS fallback after Poppins.
- **Secondary display: Omnes and Bebas Neue** — *restricted* to the comms core for new sub-logos, patterns and special pieces. **Not** for body copy. (Not bundled — ask if you need them.)
- **On the website**, weight **300 (Light)** carries headings for a calm, airy feel. **On social posts**, headlines are **bold/extrabold (700–800)** — louder, because they compete with photography.
- **Social art rule (§5.1):** minimum on-art font size is **60px** on the 1080 canvas; only go smaller in extreme need.
- A green brush-script appears on some posts for one accent word — it is **not** named in the brandbook (off-spec / special asset). The template kit substitutes **Caveat** and flags it; prefer Poppins italic if you want to stay strictly on-spec.

**Backgrounds.**
- Predominantly **white**, with generous whitespace. Section padding is large (315px / 100px at 1920w).
- **Full-bleed photography** is used once, on the *"Cuide da sua saúde"* band — a warm-toned stock image of a senior being cared for, with no overlay darkening (text is placed in the lighter upper-left region).
- **No gradients** on surfaces. No glass/blur. No grain or patterns. Backgrounds are always **flat color or a single photo**.

**Imagery.**
- **Warm, human, documentary-style photography** of seniors and caregivers. Soft daylight. No stock-photo overly-staged grins.
- **Service disciplines** are represented by small **square jpgs of real people** (nutritionist, psychologist, pharmacist, etc.) plus a handful of **monochrome purple SVG icons** (educador físico, fisioterapeuta). The mix of purple-glyph icons and photo-chips on the same row is intentional — trust "real people" plus iconic clarity.

**Animation.**
- Almost none in the static Figma. The live site uses a slider (prev/next arrows are visible). Treat motion as **gentle, short, and fading** — 160–240ms ease-out on hover/focus, no bouncing, no parallax. Older users are sensitive to unexpected motion; motion should inform, never entertain.

**Hover / press states.**
- **Hover:** solid-filled buttons go one step darker on the ink axis (e.g. `--m60-purple-600` → `--m60-purple-700`). Text links gain underline + darker purple.
- **Press:** No shrink/scale transforms. A subtle shadow-reduction or one more step darker. Do not add bouncy feedback.
- **Focus:** 3px outer glow `rgba(100,48,166,0.25)` — visible because accessibility matters for this audience.

**Borders, shadows, elevation.**
- **The signature shadow is `0 20px 80px 0 rgba(104,114,121,0.10)`** — a large, very soft, low-opacity drop. Applied to the main services card, review cards at hover, and elevated tiles. It reads as "floating gently," not "popping up."
- **Borders are hairline.** `1px solid rgba(0,0,0,0.1)` on big section containers; `1px solid #E0E0E0` on dividers. Buttons use a **0.35 alpha** border (nearly invisible), kept only for crisp edges against photo backgrounds.
- **No inner shadows.** No colored borders as "accents."

**Corner radii.**
- **3px** — CTA buttons, trust badges. Tight and restrained.
- **7–8px** — header Quero Contratar button. Slightly softer.
- **12px** — review cards, footer pill buttons.
- **15px** — content cards, hero band, big feature cards.

**Layout rules.**
- **1920w design canvas.** Content column is 1290px (sides are 315px each).
- **Header is 190px tall in two layers:** a 50px utility bar (phone, units, social) above a 140px main nav with logo + 4 menu items + CTA.
- **Cards are big.** Minimum 242×257 for a service tile; 406×354 for a location card. Click targets are generous.
- **Pinned floating WhatsApp button** bottom-left (`#25D366`, 60px circle, signature teal shadow).

**Transparency & blur.**
- Used sparingly. Only real case in the Figma is the 77% alpha on brand purple for the "Acolhemos com amor" accent. No glassmorphism, no backdrop-filters.

**Imagery color vibe.**
- **Warm and natural.** No B&W, no filters, no grain, no vignettes. Photos are shot in soft daylight with skin tones reading naturally. Do not push saturation or add duotones.

---

## Iconography

Mais60 does not use a dedicated icon font as a system. The Figma shows a **mixed approach**:

1. **Monochrome purple SVG icons** for service disciplines (Educador Físico, Fisioterapia, Farmacêutico). All rendered in `#430594` at ~60px, placed centered above the service title. These live in `assets/icon-*.svg` and should be re-used when possible.
2. **Photographic chips (circular or square jpgs)** for service disciplines that have a real person/brand associated (Nutricionista, Psicólogo, Médico de Referência, Pronto Cuidar). These are 60px squares placed in the same slot as the purple SVG icons — the brand treats "purple-icon" and "photo-chip" as visually equivalent choices.
3. **Font Awesome 5 Solid glyphs** embedded in buttons (`` arrow, `` chevron, `` clock, `` map pin). 10 usages total. When re-building, import Font Awesome 6 Solid from CDN.
4. **Colored brand glyphs** for social icons in the top utility bar — Instagram pink `#ED1376`, Facebook blue `#557DBC`, YouTube red `#FF0000`. Kept to **15×15 px**.
5. **Unicode chevrons** (▾) appear as nav-dropdown indicators at 8×4 px, rendered in `#626262`.

**No emoji.** Ever.

**Our approach.** For the redesign we standardize on:
- **Lucide icons via CDN** for all generic UI glyphs (menu, arrows, search, clock, map pin, phone, check) — **flagged as a substitution** for Font Awesome; Lucide's lighter stroke matches the 300-weight typography better than FA Solid. Swap back to Font Awesome if brand consistency with legacy pages is required.
- **Keep the purple SVG iconset** in `assets/` for service disciplines.
- **Keep photo-chip icons** for disciplines that have a person-brand; do not convert them to SVG.

---

## Brand Persona & Audience (§1.3)

The brand speaks to **"Jaqueline"** — 58, a lawyer (class A) caring for her elderly parents who live with her. She is the **decision-maker and caregiver**, not necessarily the patient. She is busy, values being able to trust the clinic completely, is always on her phone (WhatsApp + social), and wants her parents treated with dignity and competence. Write for *her*: reassuring, competent, warm, never patronizing. The patient (the 60+ parent) is the protagonist of the care; Jaqueline is who you're convincing.

**Purpose:** *"Mais cuidado para mais saúde."*
**Identity in one line (§3.1):** modern, accessible, healthy, flexible — without losing the seriousness and trust a health brand needs.

---

## Verbal Guidelines (§2)

**Tom de voz — "de igual para igual."** We talk as partners, grounded in facts and technical knowledge, and we want patients to be protagonists of their own care. We **simplify medical vocabulary** so everyone understands. We do **not** treat old age as the end of a journey — we talk about aging in a modern way, with joy, pride and enthusiasm, and we champion **prevention**. We never judge by skin color, sexual orientation, social class, age or weight; we use **inclusive language** and stand for diversity.

**Writing rules (§2.2):**
- Language close to the public — closer to spoken Portuguese, light "internetês" where it fits.
- Use the **first person plural** (*nós* / *a gente*).
- Give people a voice; include them in the care journey as protagonists.
- Show pride in being Mais 60 — value our services, structures and professionals.
- Tone: engaging, welcoming, empathetic, affectionate, inclusive, modern.
- Trust + closeness phrases: *"conte conosco"*, *"estamos aqui"*, *"sempre que precisar"*.
- Openness-to-dialogue phrases: *"agora queremos te ouvir"*, *"nos diga o que acha disso"*, *"precisamos ouvir sua opinião"*.
- Focus on **prevention**, not treatment: prevent, preserve, educate, healthy habits, well-being, quality of life.

**Terminology — use vs. avoid (§2.3):**

| Use | Avoid |
|---|---|
| Público +60, Pessoa Idosa, Terceira idade, Senioridade, Idosos | "+60" sozinho |
| Pessoa com deficiência, PCD | Pessoas com necessidades especiais, Portadores de Deficiência, Deficiente, Pessoa com mobilidade reduzida |
| Mais 60, Mais 60 Saúde, Grupo Mais 60, Unidades Mais 60 | Clínica Mais 60, Clínicas da Mais 60 |
| Unidade Santo Agostinho (USA), Unidade Pampulha (UP)… | Clínica do Santo Agostinho / da Pampulha… |
| Colaborador | Profissional Empregado |
| Áreas | Setores |

- With **investors/partners**, say *Mais 60* / *Grupo Mais 60* (holding concept) — **not** *Mais 60 Saúde*.
- *HUB* is internal-only; externally say *escritório administrativo* or *Centro de Serviço Compartilhado (CSC)*.

---

## Logo Rules (§4.1–4.3)

- **Files:** use the supplied originals — `logo-mais60-roxo.png` (positive) and `logo-mais60-branco.png` (negative). Never rebuild the wordmark.
- **Negative (white) version** on colored/dark/photo backgrounds whenever contrast with the purple is low. Always keep the logo legible against its background.
- **Minimum size:** 7 mm (print) / **30 px** (digital).
- **Clear space:** respect the protection area around the mark.
- **Never:** distort, rotate, apply effects/shadows, outline, change element proportions, or recolor the logo.
- **B&W** version only when color reproduction isn't technically possible.

---

## Photography (§3.3)

Photos must **always**: be sharp; have **no exaggerated color filters/effects**; be **as humanized as possible**; and keep **good contrast with the typography**. Real seniors and caregivers in natural light. (When type sits on a photo, add a soft scrim or use the white logo — see the post templates.)

---

## Social / Post System

The brand's posts share a consistent decorative vocabulary, captured in `ui_kits/posts/posts.css` and demonstrated in **`Templates de Post.html`** (6 ready templates with drag-drop photo slots):

- **Purple gradient** backgrounds (`--m60-grad-purple`) and flat purple.
- **Halftone dot** texture (`--m60-dots` / `--m60-dots-white`), often inside circles or in a corner patch.
- **Thin lattice / diamond** line pattern on cream content slides.
- **Rounded accent squares** in clusters of 2–3 (green + orange / amber), echoing the brand's "cantos arredondados" principle.
- **Rounded cards** (radius ~36px): purple cards over photos (white + green text), white cards for body copy (purple + green text).
- **Green highlight pill** behind a keyword; **green inline emphasis** within purple/white body text.
- **Logo lockups:** white pill containing the purple logo; plain white logo on photos.
- **Phone CTA bar:** white pill with a green phone icon + *(31) 2513-0552* + divider + logo.
- **Carousel affordances:** circular arrows + dot indicators.
- **Sizes:** 1080×1350 (feed portrait / carousel), 1080×1080 (square), 1080×1920 (story).

---

## Caveats & substitutions

- **Fonts.** Poppins ships locally in `fonts/` (all 18 files: Thin → Black + italics). `colors_and_type.css` loads them via `@font-face`. No Google Fonts dependency. **Caveat** (Google Fonts, post templates only) substitutes for the unnamed green brush-script seen on some posts — flagged. **Montserrat** is the official fallback for legacy apps; **Omnes / Bebas Neue** (secondary display) are not bundled — ask if needed.
- **Icon set.** Lucide (MIT, CDN) substitutes for Font Awesome 5 Solid. Flagged.
- **Exact homepage photos.** The hero and "Cuide da sua saúde" photos were extracted from the Figma at modest resolution. If higher-res production photography exists, please upload it and I'll swap.
