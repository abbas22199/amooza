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
- D1 database: `amooza-db`
- D1 binding در Worker: `DB`
- شناسه D1: `47897d53-d80f-437c-adf5-f24214e7470d`
- منطقه اصلی پایگاه داده: `WEUR`

جداول اولیه در D1 ساخته شده‌اند. مسیرهای API:
- `GET /api/health`
- `GET /api/courses`

برای فعال‌شدن نشانی عمومی `workers.dev`، یک‌بار صفحه Workers & Pages را در داشبورد Cloudflare باز کنید تا زیردامنه حساب ایجاد شود؛ سپس زیردامنه را برای Worker با نام `amooza-api` فعال کنید.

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
