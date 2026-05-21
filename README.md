# Maktab Dars Tahlil Tizimi

Maktab darslarini tahlil qilish uchun Next.js, Tailwind CSS va JavaScript asosida yaratilgan veb-ilova.

## Rollar

| Rol | Kirish | Sahifalar |
|-----|--------|-----------|
| **Super Admin** | `superadmin@maktab.uz` / `admin123` | Maktablar jadvali, qo'shish/tahrirlash, status toggle |
| **Maktab Admin** | `admin@school15.uz` / `school123` | O'qituvchilar, eslatmalar, til tanlash |
| **O'qituvchi** | `jasur@school15.uz` / `teacher123` | Feedback kartalar, eslatma banner, tahlil formasi |

## O'rnatish

```bash
npm install
npm run dev
```

Brauzerda [http://localhost:3000](http://localhost:3000) oching.

## Texnologiyalar

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 3
- localStorage (demo ma'lumotlar)

## Asosiy funksiyalar

- **Super Admin:** Maktablar jadvali, Aktiv/Bloklangan switch, kirish holati, maktab qo'shish modali
- **Maktab Admin:** Navbar (maktab nomi, 🇺🇿🇷🇺🇬🇧 til), o'qituvchilar jadvali (hover Edit/Delete), eslatma yuborish modali, bajarilgan/bajarilmagan eslatmalar (yashil/qizil)
- **O'qituvchi:** Mobil navbar, feedback kartalar, eslatma alert, dars tahlil formasi (ikonlar bilan)
