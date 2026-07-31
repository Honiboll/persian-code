# Persian Code — سایت معرفی تیم

لندینگ تک‌صفحه‌ای برای لینک «ساخته‌شده توسط» در فوتر سایت‌های مشتری. موشن‌های سینمایی از **Higgsfield** به‌صورت فایل MP4 از پیش ساخته در `public/motion/` پخش می‌شوند (بدون API در زمان بازدید).

## اجرا

```bash
cd team-site
npm install
npm run dev
```

بیلد استاتیک:

```bash
npm run build
# خروجی: dist/
```

## محتوا

- اعضای تیم و پروژه‌ها: [`src/data/team.ts`](src/data/team.ts)
- راهنمای ساخت ویدیو Higgsfield: [`MOTION.md`](MOTION.md)

تا وقتی MP4ها را نگذاری، posterهای SVG نمایش داده می‌شوند.

## دیپلوی لیارا (استاتیک)

1. اپلیکیشن **Static** در لیارا بساز
2. ریشه پروژه را `team-site` بگذار (یا کل ریپو با build location مناسب)
3. دستور بیلد: `npm run build`
4. خروجی: `dist`
5. دامنه دلخواه (مثلاً `team.diamonddev.online`) وصل کن

فایل [`liara.json`](liara.json) برای دیپلوی از همین پوشه آماده است:

```bash
cd team-site
liara deploy
```

## استفاده در سایت مشتری

در فوتر:

```html
<a href="https://TEAM_DOMAIN" target="_blank" rel="noopener">
  ساخته شده توسط Persian Code
</a>
```
