# 🚀 Panduan Deploy Game "Jejak Baikmu Untuk Bumi"

## 📁 Struktur File yang Dibutuhkan

Pastikan Anda memiliki semua file berikut:

```
jejak-baikmu-untuk-bumi/
├── index.html          # File utama game
├── script.js           # Logika game dan kuis
├── style.css           # Styling dan animasi
├── README.md           # Dokumentasi game
├── Jalankan_Game.bat   # Untuk Windows (opsional)
└── image/              # Folder gambar (WAJIB!)
    ├── logo.jpg
    ├── tumbler.jpg
    ├── buang sampah.jpg
    ├── kran.jpg
    ├── aman.jpg
    ├── Quis.jpg
    ├── sampah.jpg
    ├── hemat.jpg
    ├── baterai.jpg
    ├── mancing.jpg
    ├── rindang.jpg
    ├── kali.jpg
    ├── eco.jpg
    ├── tisue.jpg
    ├── popok.jpg
    ├── pilah.jpg
    ├── kompos.jpg
    ├── pasar.jpg
    ├── tusuk.jpg
    └── finish.jpg
```

## 🌐 Method 1: GitHub Pages (Recommended)

### Step 1: Buat Repository
1. Buka [github.com](https://github.com) dan login/daftar
2. Klik "New Repository"
3. Nama: `jejak-baikmu-untuk-bumi`
4. Centang "Add a README file"
5. Klik "Create repository"

### Step 2: Upload Files
1. Klik "uploading an existing file"
2. Drag & drop semua file game
3. **PENTING**: Upload folder `image/` dengan semua gambar
4. Tulis commit message: "Initial game upload"
5. Klik "Commit changes"

### Step 3: Aktifkan GitHub Pages
1. Masuk ke repository → Settings
2. Scroll ke "Pages" di sidebar kiri
3. Source: "Deploy from a branch"
4. Branch: "main"
5. Folder: "/ (root)"
6. Klik "Save"

### Step 4: Akses Game
- URL akan menjadi: `https://[username].github.io/jejak-baikmu-untuk-bumi`
- Tunggu 5-10 menit untuk deployment
- Game siap dimainkan!

## ⚡ Method 2: Netlify (Tercepat)

### Step 1: Siapkan Folder
1. Buat folder `jejak-baikmu-untuk-bumi`
2. Copy semua file game ke folder tersebut
3. Pastikan `index.html` ada di root folder

### Step 2: Deploy
1. Buka [netlify.com](https://netlify.com)
2. Drag & drop folder ke area "Deploy"
3. Tunggu proses upload selesai
4. Game langsung online!

### Step 3: Custom Domain (Opsional)
1. Klik "Domain settings"
2. Ubah nama dari random menjadi yang mudah diingat
3. Contoh: `jejak-baikmu-untuk-bumi.netlify.app`

## 🔧 Method 3: Vercel

### Step 1: Upload
1. Buka [vercel.com](https://vercel.com)
2. Klik "New Project"
3. Upload folder atau connect GitHub
4. Deploy otomatis!

## ✅ Checklist Sebelum Deploy

- [ ] Semua file ada (HTML, CSS, JS)
- [ ] Folder `image/` lengkap dengan 20+ gambar
- [ ] Game berjalan normal di local
- [ ] Tidak ada error di browser console
- [ ] Semua link gambar menggunakan path relatif

## 🎯 Tips Sukses

### 1. **Pastikan Path Gambar Benar**
```javascript
// ✅ BENAR - path relatif
"image/logo.jpg"

// ❌ SALAH - path absolut
"D:/Ular Tangga/image/logo.jpg"
```

### 2. **Test di Browser Lain**
- Chrome, Firefox, Safari, Edge
- Mobile browser (Android/iOS)

### 3. **Optimasi untuk Mobile**
- Game sudah responsive
- Touch-friendly untuk tablet

### 4. **Share Link**
Setelah online, Anda bisa share link ke:
- Siswa/mahasiswa
- Kolega guru
- Media sosial
- Email

## 🌟 Keuntungan Online

- ✅ **Akses 24/7** dari mana saja
- ✅ **Tidak perlu install** apapun
- ✅ **Cross-platform** (Windows, Mac, Linux, Mobile)
- ✅ **Easy sharing** via link
- ✅ **Always updated** - edit sekali, update semua
- ✅ **Professional** - terlihat lebih kredibel

## 🔄 Update Game

### GitHub Pages:
1. Edit file di repository
2. Commit changes
3. Otomatis update di website

### Netlify:
1. Drag & drop folder baru
2. Otomatis replace deployment

## 📊 Analytics (Opsional)

Tambahkan Google Analytics untuk melihat:
- Berapa orang yang main
- Dari negara mana
- Device apa yang digunakan
- Waktu bermain

## 🆘 Troubleshooting

### Gambar Tidak Muncul:
- Pastikan folder `image/` terupload
- Check case-sensitive filename
- Pastikan path relatif, bukan absolut

### Game Tidak Jalan:
- Buka Developer Tools (F12)
- Check Console untuk error
- Pastikan semua file terupload

### Slow Loading:
- Compress gambar jika terlalu besar
- Gunakan format WebP untuk gambar

---

**Selamat! Game Anda akan segera online dan bisa dimainkan oleh siapa saja! 🎮🌍**