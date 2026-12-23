# Nozima Baxtiyorova: portfolio

React 19, Vite 8, Tailwind CSS 4.

## Ishga tushirish

Node.js o‘rnatilgan bo‘lishi kerak. Shu papkada terminal oching:

```
npm install
npm run dev
```

Brauzerda http://localhost:5201 manzilini oching.

Internetga joylanadigan nusxa: `npm run build`, natija `dist` papkasida. Uni tekshirish: `npm run preview`.
`dev` va `preview` bitta portdan foydalanadi, bir vaqtda bittasini ishga tushiring.

## Matnlarni o‘zgartirish

Hamma matn `src/data.js` faylida. `about.text` dagi ikki gap vaqtinchalik: ularni o‘z so‘zlaringiz bilan yozing.

## Aloqa ma’lumotlari

`src/data.js` ichidagi `contacts`:

```js
export const contacts = {
  email: '',      // 'ism@pochta.uz'
  telegram: '',   // foydalanuvchi nomi yoki to‘liq havola
  github: '',
  instagram: '',
  city: '',
  status: '',
}
```

Faqat to‘ldirilgan qatorlar “Aloqa” bo‘limida ko‘rinadi.

## Rasm qo‘shish

1. Rasmni `public/photo.jpg` qilib saqlang.
2. `src/data.js` da `profile.photo: '/photo.jpg'` deb yozing.

Rasm bosh ekrandagi chizma o‘rnida chiqadi.

## Loyiha qo‘shish

`projects` ro‘yxatiga yangi obyekt yozing:

```js
{
  title: 'Loyiha nomi',
  text: 'Qisqa tavsif.',
  tools: ['HTML', 'CSS'],
  details: [{ title: 'Vazifa', text: '...' }],
  image: '/loyiha-2.webp',  // public/ ichidagi rasm; bo‘sh bo‘lsa nomi yozilgan karta chiqadi
  link: '',                 // bo‘sh bo‘lsa tugma chiqmaydi
}
```

`public/shots/bosh.webp` shu saytning o‘zidan olingan rasm. Bosh ekran o‘zgarsa, yangi skrinshot bilan almashtiring (nisbati 8:5).
