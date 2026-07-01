# Focus List — Todo App

Aplikasi Todo List sederhana untuk Tugas Praktikum Pemrograman Web (React + Tailwind CSS).

## Fitur
- Tambah todo baru lewat input teks
- Hapus todo
- Edit todo (klik ikon pensil, tekan Enter atau klik di luar untuk simpan)
- Tandai todo selesai (checkbox), teks selesai tampil dicoret
- Counter jumlah todo yang belum selesai
- Judul tab browser (document.title) otomatis update lewat `useEffect`
- Layout responsif (mobile & desktop)

## Struktur Komponen
```
src/
├── App.jsx              # State utama + logic (useState, useEffect)
├── main.jsx              # Entry point React
├── index.css             # Tailwind + font
└── components/
    ├── Header.jsx        # Judul aplikasi + counter todo tersisa
    ├── TodoForm.jsx       # Input untuk menambah todo baru
    ├── TodoList.jsx       # Merender daftar TodoItem
    └── TodoItem.jsx       # Satu item todo (toggle, edit, hapus)
```

Data todo disimpan di `App.jsx` menggunakan `useState`, lalu diturunkan ke
komponen anak melalui **props**. Setiap komponen fungsional bersifat terpisah
dan reusable.

## Cara Menjalankan
```bash
npm install
npm run dev
```
Buka `http://localhost:5173` di browser.

## Build untuk Produksi
```bash
npm run build
npm run preview
```

## Teknologi
- React (Vite)
- Tailwind CSS
- React Hooks: `useState`, `useEffect`
