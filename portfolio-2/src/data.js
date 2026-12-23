// Saytdagi barcha matnlar shu faylda. Tushuntirish: README_UZ.md

export const profile = {
  name: 'Nozima Baxtiyorova',
  firstName: 'Nozima',
  role: 'Veb-dasturlashni o‘rganyapman',
  // Rasm: faylni public/ ichiga qo‘ying va shu yerga '/photo.jpg' deb yozing.
  // Bo‘sh tursa, o‘rnida chizma ko‘rinadi.
  photo: '',
}

// Faqat to‘ldirilgan qatorlar saytda ko‘rinadi.
export const contacts = {
  email: '', // 'ism@pochta.uz'
  telegram: '', // 'foydalanuvchi_nomi' yoki to‘liq havola
  github: '', // 'foydalanuvchi_nomi' yoki to‘liq havola
  instagram: '', // 'foydalanuvchi_nomi' yoki to‘liq havola
  city: '',
  status: '',
}

// Kursdagi tartib bo‘yicha. code — namuna, o‘zlashtirilgan daraja emas.
export const topics = [
  {
    name: 'HTML',
    file: 'sahifa.html',
    note: 'Sahifa tuzilishi: sarlavha, matn va havola.',
    code: `<article>
  <h1>Salom, dunyo!</h1>
  <p>Bu namuna sahifa.</p>
  <a href="#aloqa">Aloqa</a>
</article>`,
  },
  {
    name: 'CSS',
    file: 'uslub.css',
    note: 'Ko‘rinish: rang va ichki bo‘shliq.',
    code: `.tugma {
  background: #1f3d33;
  color: #ffffff;
  padding: 12px 24px;
}`,
  },
  {
    name: 'Git va GitHub',
    file: 'terminal',
    note: 'Kod tarixini saqlash va GitHub’ga yuborish.',
    code: `git init
git add .
git commit -m "Birinchi versiya"
git branch -M main
git remote add origin <repozitoriy-manzili>
git push -u origin main`,
  },
  {
    name: 'JavaScript',
    file: 'hisob.js',
    note: 'Tugma bosilganda sahifadagi matnni o‘zgartirish.',
    code: `const tugma = document.querySelector('button');
let soni = 0;
tugma.addEventListener('click', () => {
  soni += 1;
  tugma.textContent = \`Bosildi: \${soni}\`;
});`,
  },
  {
    name: 'Bootstrap',
    file: 'ustunlar.html',
    note: 'Tor ekranda bitta, kengida ikkita ustun.',
    code: `<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6">Chap</div>
    <div class="col-12 col-md-6">O‘ng</div>
  </div>
</div>`,
  },
  {
    name: 'Tailwind CSS',
    file: 'tugma.html',
    note: 'Uslub to‘g‘ridan-to‘g‘ri klasslar orqali beriladi.',
    code: `<button class="rounded-lg bg-blue-700 px-6 py-3
  font-bold text-white hover:bg-blue-800">
  Yuborish
</button>`,
  },
  {
    name: 'TypeScript',
    file: 'loyiha.ts',
    note: 'Ma’lumot shaklini tur bilan belgilash.',
    code: `interface Loyiha {
  nomi: string;
  havola?: string;
}
const sayt: Loyiha = { nomi: 'Portfel' };`,
  },
  {
    name: 'Node.js',
    file: 'server.mjs',
    note: '3000-portda javob beradigan kichik server.',
    code: `import { createServer } from 'node:http';

createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Salom!');
}).listen(3000);`,
  },
  {
    name: 'React',
    file: 'Hisob.jsx',
    note: 'Holatni saqlaydigan komponent.',
    code: `import { useState } from 'react';

export default function Hisob() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,
  },
  {
    name: 'Sun’iy intellekt bilan ishlash',
    file: 'so‘rov.txt',
    note: 'Sun’iy intellektga aniq yozilgan so‘rov.',
    code: `React komponenti nima ekanini tushuntir.
Men boshlovchiman, oddiy so‘zlar bilan yoz.
Bitta qisqa kod misoli qo‘sh.`,
  },
]

export const header = {
  nav: [
    { id: 'mavzular', label: 'Mavzular' },
    { id: 'haqimda', label: 'Men haqimda' },
    { id: 'loyiha', label: 'Loyiham' },
    { id: 'aloqa', label: 'Aloqa' },
  ],
  write: 'Menga yozing',
  menu: 'Menyu',
  navLabel: 'Bo‘limlar',
  skip: 'Asosiy qismga o‘tish',
}

export const hero = {
  title: 'Salom, men Nozima',
  lead: 'Veb-dasturlashni o‘rganyapman. Bu sahifada kurs mavzulari va kurs loyiham bor.',
  topics: 'Mavzularni ko‘rish',
  project: 'Loyiham',
  art: 'Chizma: deraza yonidagi yog‘och stol, ochiq noutbuk, uxlayotgan mushuk, krujka, kitoblar va novdali guldon.',
}

export const course = {
  title: 'Kursda o‘rganayotganlarim',
  hint: 'Mavzuni bosing: unga oid qisqa namuna ochiladi.',
  sample: 'Namuna kod',
  prompt: 'Namuna so‘rov',
  copy: 'Nusxalash',
  copied: 'Nusxalandi',
  copyFail: 'Nusxalab bo‘lmadi. Kodni belgilab, Ctrl+C bosing.',
}

export const about = {
  title: 'Men haqimda',
  // Quyidagi ikki gap vaqtinchalik: ularni o‘z so‘zlaringiz bilan almashtiring.
  text: 'Professional IT dasturlash kursida veb-dasturlashni o‘rganyapman. Kurs loyiham mavzusi: “Shaxsiy portfel va ish namunalari” sayti.',
}

export const work = {
  title: 'Loyiham',
  titleMany: 'Loyihalarim',
  open: 'Loyiha tafsilotlari',
  toolsLabel: 'Texnologiyalar',
  linkLabel: 'Saytni ko‘rish',
  close: 'Oynani yopish',
}

// Yangi loyiha qo‘shish: shu ro‘yxatga yana bitta obyekt yozing.
// image: public/ ichidagi rasm, masalan '/loyiha-2.webp'. link: bo‘sh bo‘lsa tugma chiqmaydi.
export const projects = [
  {
    title: 'Shaxsiy portfel va ish namunalari',
    text: 'Case study, kontakt va havolalar uchun joy ajratilgan bir sahifali sayt. Siz hozir shu sahifani ko‘rib turibsiz.',
    tools: ['React', 'Tailwind CSS', 'Vite'],
    details: [
      { title: 'Vazifa', text: '“Shaxsiy portfel va ish namunalari” sayti: case study, kontakt va havolalar.' },
      {
        title: 'Yechim',
        text: 'Bitta sahifa: kurs mavzulari ro‘yxati, har biriga kod namunasi va nusxalash tugmasi, loyiha tafsilotlari oynasi, telefon va keng ekranga moslashish. Aloqa havolalari ma’lumot to‘ldirilganda ko‘rinadi.',
      },
      { title: 'Texnologiyalar', text: 'React, Tailwind CSS va Vite.' },
    ],
    image: '/shots/bosh.webp',
    link: '',
  },
]

export const contact = {
  title: 'Aloqa',
  empty: 'Aloqa ma’lumotlari tez orada qo‘shiladi.',
  labels: { email: 'Email', telegram: 'Telegram', github: 'GitHub', instagram: 'Instagram', city: 'Shahar', status: 'Holat' },
  open: 'Ochish',
  copy: 'Nusxalash',
  copied: 'Email nusxalandi',
  copyFail: 'Nusxalab bo‘lmadi. Manzilni belgilab oling.',
  top: 'Yuqoriga',
}
