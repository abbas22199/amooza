# آموزا | AMOOZA

پلتفرم آموزش آنلاین چندزبانه؛ نسخه آغازین شامل رابط کاربری فارسی RTL، کاتالوگ دوره‌ها و API مبتنی بر Cloudflare Workers است.

## ساختار

- `src/`: رابط وب React + TypeScript + Vite
- `worker/`: کد منبع API و طرح پایگاه داده
- `worker/schema.sql`: جداول دوره‌ها، درس‌ها و ثبت‌نام‌ها

## اجرای وب‌اپ در محیط توسعه

```bash
npm install
npm run dev
```

برای ساخت نسخه وب:

```bash
npm run build
```

## زیرساخت Cloudflare

- Worker API: `amooza-api`
- API URL: `https://amooza-api.abbasshams61.workers.dev`
- Health check: `https://amooza-api.abbasshams61.workers.dev/api/health`
- D1 database: `amooza-db`
- D1 binding در Worker: `DB`
- شناسه D1: `47897d53-d80f-437c-adf5-f24214e7470d`
- منطقه اصلی پایگاه داده: `WEUR`

جداول اولیه در D1 ساخته شده‌اند. مسیرهای API:
- `GET /api/health`
- `GET /api/courses`

نشانی عمومی `workers.dev` برای Worker با نام `amooza-api` فعال شده است.

## انتشار وب

پروژه Cloudflare Pages با مخزن GitHub متصل شده است.
- نام پروژه: `amooza`
- شاخه انتشار: `main`
- دستور ساخت: `npm run build`
- پوشه خروجی: `dist`
- نشانی پروژه: `https://amooza.pages.dev`

هر commit جدید در شاخه `main` باید انتشار خودکار را فعال کند.

## وضعیت نسخه آغازین

این مخزن شامل اسکلت اولیه رابط وب و API است. ورود و ثبت‌نام واقعی، پنل مدیریت، پرداخت، ویدئو، کلاس زنده، آزمون و گواهی‌نامه هنوز پیاده‌سازی نشده‌اند. نسخه وب نیز هنوز به‌صورت عمومی deploy نشده است.


<!-- Cloudflare Pages deployment trigger -->
