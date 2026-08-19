---
name: mais60-design
description: Use this skill to generate well-branded interfaces and assets for Mais60, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Essentials at a glance
- Mais60 is a network of clinics serving patients **60+** — the largest private Geriatrics/Gerontology service in Minas Gerais. Tone is **"de igual para igual"**: warm, partner-like, fact-based, inclusive, prevention-focused. Portuguese (pt‑BR), first person plural (nós / a gente). Audience persona = **"Jaqueline"**, the caregiver-daughter (see README §1.3).
- **Font:** Poppins (local, all weights). Website headings lean Light 300; **post headlines are bold/extrabold 700–800**. Min on-art font size **60px** @1080. Fallback Montserrat.
- **Official palette (6):** purple `#430593` (anchor), green `#27CC95` (accent), orange `#FB5C3D`, blue `#06AAFC`, amber `#FFA300`, tint `#E8F3F5`. Purple dominates, green accents, the trio punctuates (mostly as rounded accent squares).
- **Terminology matters** — use *Pessoa Idosa / Público +60 / Mais 60*; avoid *Clínica Mais 60*, *Deficiente*, bare *+60*. Full table in README §2.3.
- All tokens live in `colors_and_type.css` (CSS vars `--m60-`).
- **Website** components: `ui_kits/website/`. **Social posts:** `Templates de Post.html` + `ui_kits/posts/posts.css` (drag-drop photo templates).
- Official logos + photos in `assets/`. Logo rules: white version on dark/photo; never distort/recolor/rotate; min 30px.

## Rules of thumb
- Headlines are light, not bold. Let weight come from color and size, not boldness.
- Radii are generous on cards (20–30px); buttons are gently rounded (6–8px).
- Photos feel warm and natural — real people over illustrations. Round portraits are a signature.
- WhatsApp floating action button is the standard contact accelerator on consumer surfaces.
- Do not introduce gradients, neon accents, or heavy shadows — the brand is soft and quiet.
