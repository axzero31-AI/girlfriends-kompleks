# Girlfriends Kompleks - Abbas & Uun

Website statis romantis untuk foto, cerita, surat, permainan, daftar rencana, dan kenangan. Dibuat dengan HTML, CSS, dan vanilla JavaScript; dapat dibuka di desktop maupun ponsel.

## Jalankan di perangkat sendiri

Buka folder ini di VS Code lalu jalankan `index.html` dengan Live Server. Untuk membagikan website kepada Uun, publikasikan folder ini ke GitHub Pages:

1. Buat akun GitHub bila belum punya, lalu pasang GitHub Desktop.
2. Di GitHub Desktop pilih **File > Add Local Repository > Choose**, lalu pilih folder proyek ini. Jika diminta, pilih **create a repository** untuk folder tersebut.
3. Pilih **Publish repository** dan buat repo **Public**.
4. Di halaman repo GitHub buka **Settings > Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, cabang `main`, folder `/ (root)`, lalu **Save**.
5. Setelah Pages selesai menerbitkan situs, GitHub menampilkan URL `https://USERNAME.github.io/NAMA-REPO/`. Kirim tautan itu kepada Uun; tautan bisa dibuka dari browser ponsel.

GitHub Pages membuat situs dapat diakses publik. Foto utama dan file lain yang disertakan di repo dapat dilihat siapa pun yang membuka situs. Data cerita, surat, mood, dan daftar yang dimasukkan pengunjung tersimpan di browser/perangkat masing-masing; data itu belum tersinkron antara Abbas dan Uun. Musik yang diunggah juga tersimpan lokal di browser.

## Isi proyek

- `index.html`, `style.css`, `script.js`: aplikasi dan tampilan responsif.
- `assets/night-balcony.webp`: latar malam untuk layar desktop.
- `assets/night-balcony-mobile.webp`: versi latar untuk layar ponsel.
- `assets/optimized/`: foto Abbas dan Uun dalam ukuran WebP responsif.
- Repo publik hanya memuat foto WebP yang dipakai situs; JPG sumber tidak ikut diunggah.

## Fitur

- Beranda dengan hitungan sejak 31 Juli 2026, ulang tahun Abbas dan Uun, profil kesukaan, ide jalan-jalan, foto polaroid, galeri, dan pintasan.
- Our Story, Gallery, Love Letter, Mini Games, To-do List, Wishlist, Time Capsule, Memory Book, dan Settings.
- Love Duel 1 vs 1 bergiliran, Tic Tac Toe 1 vs 1, kuis personal, dan riwayat skor hingga 50 permainan; riwayat tersimpan lokal di perangkat yang dipakai bermain.
- Preferensi, cerita, surat, permainan, dan daftar tersimpan di browser lokal.
- Foto dan musik tambahan disimpan pada browser/perangkat yang mengunggahnya.
- Tema terang/gelap, navigasi keyboard, animasi yang menghormati `prefers-reduced-motion`, dan tata letak responsif.
