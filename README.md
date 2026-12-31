# Blue Bloom — A Little Surprise

Website ucapan interaktif bernuansa navy, sky blue, dan ice blue.

## Jalankan lokal
1. Install Node.js.
2. Buka folder ini di VS Code.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`, lalu buka URL lokal yang muncul.

## Deploy ke Vercel
1. Upload/push seluruh isi folder ini ke repository GitHub.
2. Login ke https://vercel.com lalu pilih **Add New → Project**.
3. Import repository tersebut.
4. Framework: Vite (biasanya terdeteksi otomatis).
5. Build command: `npm run build`; Output directory: `dist`.
6. Klik **Deploy**.

Bisa juga deploy dengan Vercel CLI: `npm i -g vercel`, lalu jalankan `vercel` di folder project.

## Personalisasi
Edit nama, PIN, dan isi pesan pada konstanta `CONFIG` di `src/main.jsx`.
Mascot dibuat original dengan CSS, bukan mengambil karakter berhak cipta.
