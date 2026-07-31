# Higgsfield motion pipeline

ویدیوها را در [Higgsfield](https://higgsfield.ai) بساز و فایل‌ها را دقیقاً با این نام‌ها در `public/motion/` بگذار. تا وقتی فایل نباشد، سایت poster SVG را نشان می‌دهد.

## قرارداد فایل‌ها

| فایل | محل استفاده | مدت پیشنهادی |
|------|-------------|--------------|
| `hero-loop.mp4` | پس‌زمینه Hero | ۴–۸ ثانیه، loop-friendly |
| `member-parham.mp4` | کارت عضو پرهام | ۳–۵ ثانیه |
| `member-2.mp4` | کارت عضو ۲ | ۳–۵ ثانیه |
| `member-3.mp4` | کارت عضو ۳ | ۳–۵ ثانیه |
| `work-atmosphere.mp4` | پس‌زمینه بخش کارها (اختیاری) | ۵–۸ ثانیه |

Posterهای آماده (جایگزین تا ویدیو برسه):

- `public/motion/posters/hero.svg`
- `public/motion/posters/member.svg`
- `public/motion/posters/work.svg`

تنظیمات خروجی پیشنهادی: **۹–۱۶ یا ۱۶–۹** بسته به جایگاه، **بدون صدا** (سایت همیشه muted پخش می‌کند)، H.264/MP4.

---

## Hero — `hero-loop.mp4`

**مدل / حالت:** Cinema Studio یا Seedance — ambient loop

**Prompt (EN):**

```text
Cinematic abstract tech atmosphere, deep forest-green and charcoal tones,
soft golden light flares like diamond facets, slow camera drift,
subtle particulate glow, no people, no text, seamless loop-friendly ending,
high-end brand film look, muted colors, elegant and calm
```

**نکته:** از presetهای شلوغ (انفجار، زامبی، …) برای hero استفاده نکن. Ambient + slow camera.

---

## Member portraits — `member-*.mp4`

**جریان:** Image-to-Video (DoP) روی عکس پرتره واقعی

1. عکس مربعی یا عمودی تمیز آپلود کن
2. Motion preset پیشنهادی: **Orbit 360** یا **Elevate** (شدت ~۰.۶–۰.۸)
3. Prompt کوتاه:

```text
Subtle cinematic camera move around a professional portrait,
soft studio lighting, forest-green background, natural micro-motion,
keep face identity stable, no distortion, premium branding feel
```

اگر عکس عضو آماده نیست، اول با Soul / text-to-image پرتره بساز، بعد image-to-video.

نام فایل را با `id` عضو در `src/data/team.ts` یکی نگه دار (`member-parham.mp4` برای `id: 'parham'`).

---

## Work atmosphere — `work-atmosphere.mp4`

**Prompt (EN):**

```text
Soft out-of-focus workspace atmosphere, dark desk with warm amber rim light,
shallow depth of field, gentle camera pan, abstract code reflections,
no readable UI text, calm premium mood matching forest and gold palette
```

---

## بعد از export

```bash
# فایل‌ها را اینجا کپی کن:
team-site/public/motion/hero-loop.mp4
team-site/public/motion/member-parham.mp4
team-site/public/motion/member-2.mp4
team-site/public/motion/member-3.mp4
team-site/public/motion/work-atmosphere.mp4
```

سپس `npm run dev` و اسکرول کن — ویدیو فقط وقتی در viewport است پخش می‌شود.

## API (اختیاری)

اگر key داری می‌توانی با `@higgsfield/client` تولید را اتومات کنی؛ برای این فاز لازم نیست. تولید دستی در UI Higgsfield کافی است.
