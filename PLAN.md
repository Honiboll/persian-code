# سایت معرفی تیم با موشن Higgsfield

## رویکرد

Higgsfield یک موتور **تولید ویدیو/موشن AI** است (DoP, Seedance, Viral Presets مثل Orbit 360 / Elevate). برای سایت معرفی تیم، موشن‌ها را **یک‌بار** با Higgsfield می‌سازیم و به‌صورت فایل MP4/WebM داخل سایت می‌گذاریم. بازدیدکننده API صدا نمی‌زند (کند، هزینه‌بر، و از ایران ناپایدار).

تعامل UI صفحه (fade/reveal اسکرول) با CSS + کمی JS سبک انجام می‌شود؛ هویت بصری موشن از کلیپ‌های Higgsfield می‌آید.

**برند:** Persian Code

**اسکوپ:** یک لندینگ تک‌صفحه‌ای — مناسب لینک فوتر/«ساخته‌شده توسط» در سایت‌های مشتری.

## معماری سایت

Vite + React + TypeScript (استاتیک، قابل دیپلوی روی لیارا).

```mermaid
flowchart LR
  HF[Higgsfield_UI] -->|export_MP4| Assets[public/motion]
  Assets --> Site[Vite_React_Landing]
  Site --> Host[Liara_static]
  ClientSites[سایتهای_مشتری] -->|لینک_فوتر| Host
```

### بخش‌های صفحه (یک composition در hero)

1. **Hero full-bleed** — ویدیو Higgsfield به‌عنوان صفحهٔ غالب + نام برند درشت + یک جمله + یک CTA (تماس / پروژه‌ها)
2. **تیم** — کارت‌های تعاملی اعضا؛ هر عضو می‌تواند thumbnail ثابت + کلیپ کوتاه Higgsfield (مثلاً Orbit/Elevate روی پرتره) داشته باشد
3. **کارها** — ۳–۶ پروژه نمونه با استیل یکسان
4. **تماس** — ایمیل / تلگرام / لینک دامنه

طراحی مطابق قواعد فرانت: برند اول، بدون کارت در hero، بدون تم بنفش پیش‌فرض AI، فونت expressive (Syne + Vazirmatn).

## نقش Higgsfield (pipeline محتوا)

| کلیپ | کاربرد | پیشنهاد Higgsfield |
|------|--------|-------------------|
| `hero-loop.mp4` | پس‌زمینه viewport اول | Cinema / ambient loop کوتاه، mute، loop |
| `member-*.mp4` | reveal اعضای تیم | Image-to-video + motion preset (Orbit 360 / Elevate) |
| `work-atmosphere.mp4` | بخش پروژه‌ها (اختیاری) | preset سبک، نه شلوغ |

جزئیات promptها: [`MOTION.md`](MOTION.md)

پخش ویدیو در سایت:
- `muted` + `playsInline` + `loop` برای hero
- `preload="metadata"` و poster برای موبایل
- play/pause بر اساس IntersectionObserver تا باتری هدر نرود

## داده تیم

محتوای editable: [`src/data/team.ts`](src/data/team.ts)

## هاست و استفاده در سایت‌های دیگر

- بیلد استاتیک (`vite build`) → دیپلوی لیارا
- در فوتر سایت‌های مشتری: `ساخته شده توسط Persian Code` → لینک به این لندینگ

## خارج از اسکوپ این فاز

- پنل ادمین / CMS
- تولید زنده ویدیو برای هر بازدیدکننده
- چندزبانه کامل
- اتصال به ربات/پنل Marzban

## وضعیت تحویل

- [x] اسکلت Vite/React لندینگ
- [x] سکشن‌ها + استایل + پخش ویدیوهای Higgsfield
- [x] `MOTION.md` با prompt و لیست فایل‌های لازم
- [x] README اجرا و دیپلوی لیارا
