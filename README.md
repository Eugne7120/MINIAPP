# PUMPK MiniApp (Telegram WebApp)
Virtual pet kecil yang berjalan sebagai Telegram Mini App.

## Fitur
- UI status: Hunger, Fun, Energy
- Aksi: Feed, Play, Rest, Chat (dengan Web Speech API)
- Persisten lokal (localStorage)
- Siap di-deploy ke Vercel/Netlify/GitHub Pages (statis)

## Deploy ke Vercel (Gratis)
1. Buat akun di https://vercel.com dan login.
2. Klik **Add New Project → Import** lalu pilih repo GitHub *atau* klik **Deploy** lalu drag-drop folder ini.
3. Tunggu URL keluar, contoh: `https://pumpk-miniapp.vercel.app`.

## Hubungkan ke Bot Telegram
1. Buka @BotFather → `/newbot` → ambil **API Token`.
2. Atur tombol WebApp: `/setmenubutton` → pilih bot → pilih **Web App** → masukkan URL Vercel kamu.
3. Buka bot kamu di Telegram → tombol **Open App** muncul → jalankan miniapp-nya.

## Opsi AI (Gratis kuota)
- Ganti fungsi `chat()` di `script.js` dengan panggilan API Gemini kalau ingin AI balasan teks.
- Untuk suara, Web Speech API sudah aktif (gratis).

## Kustomisasi
- Ganti `assets/character.svg` dengan karakter kamu.
- Ubah warna di `style.css` bagian `:root{ ... }`.
- Tambah database (Supabase/Firebase) jika ingin server-side save per user.
