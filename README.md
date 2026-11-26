# DompetFlow · Keuangan pribadi

Aplikasi catatan keuangan pribadi (pemasukan, pengeluaran, budget, crypto) yang jalan langsung di browser.
Tanpa login, tanpa server, tanpa database: semua data disimpan di browser yang kamu pakai.

## Isi folder

```
index.html          → aplikasi DompetFlow
404.html            → halaman kalau link salah
vercel.json         → setting Vercel (cache font + header keamanan)
site.webmanifest    → biar bisa "Tambahkan ke layar utama" di HP
robots.txt          → supaya tidak muncul di Google
favicon.ico
assets/css/         → base.css, sub.css, keuangan.css
assets/js/          → app.js, i18n.js, keuangan.js, keuangan-crypto.js
assets/fonts/       → font Poppins & Inter (sudah lokal, tidak perlu Google Fonts)
assets/icons/       → ikon aplikasi
```

## Upload ke GitHub (tanpa aplikasi apa pun)

1. Buka https://github.com/new, isi **Repository name**: `dompetflow`.
2. Pilih **Private** (disarankan), lalu klik **Create repository**.
3. Di halaman repo yang baru, klik link **uploading an existing file**.
4. Buka folder `dompetflow` di komputer, **blok semua isinya** (index.html, assets, vercel.json, dll),
   lalu seret ke halaman GitHub. Jangan seret folder `dompetflow`-nya, tapi isinya.
5. Tunggu semua file terunggah, lalu klik **Commit changes**.

Pastikan di GitHub `index.html` ada di halaman paling depan repo (bukan di dalam folder lain).

## Deploy ke Vercel

1. Buka https://vercel.com, lalu login pakai akun GitHub.
2. Klik **Add New… → Project**, pilih repo `dompetflow`, klik **Import**.
3. Setting yang dipakai:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command & Output Directory: **kosongkan**
4. Klik **Deploy**. Sekitar 30 detik kemudian kamu dapat link seperti `dompetflow.vercel.app`.

Setiap kali kamu mengganti file di GitHub, Vercel otomatis update sendiri.

Mau pakai domain sendiri? Di Vercel: **Project → Settings → Domains → Add**.

## Data awal

Saat link dibuka pertama kali di browser baru, isinya langsung:
- Saldo awal **Rp0**, isi sendiri lewat **Atur saldo awal**
- Data crypto per 26 Nov: Binance (saldo Rp15.132.000) dan Gate

Kalau angkanya beda, klik **Atur saldo awal**, atau pakai Restore di bawah supaya semua transaksi ikut.

## Pindahkan data lama ke website baru

Data disimpan per browser dan per alamat website. Jadi data di versi lama (`C:\ai-tool-flow.com`) **tidak otomatis ikut** ke link Vercel.

1. Buka DompetFlow versi lama, lalu klik **💾 Backup**. File `dompetflow-backup-tanggal.json` akan terunduh.
2. Buka link Vercel kamu, klik **♻️ Restore**, lalu pilih file tadi.
3. Selesai. Transaksi, saldo awal, budget, dan catatan crypto ikut pindah semua.

Cara yang sama dipakai untuk pindah ke HP atau browser lain.

## Pasang di HP seperti aplikasi

- **Android (Chrome):** buka link Vercel, lalu menu ⋮ → **Tambahkan ke layar utama**.
- **iPhone (Safari):** buka link Vercel, lalu tombol Bagikan → **Add to Home Screen**.

## Penting

- Rajin klik **Backup** (misalnya seminggu sekali), terutama sebelum hapus riwayat browser.
- Kalau ada data yang hilang, klik **🕘 Kembalikan data** untuk memilih cadangan otomatis.
  Cadangan dibuat maksimal 1x per jam, dan yang disimpan 10 terakhir.
- Data awal di atas tertanam di file website. Jadi **jangan sebar link Vercel-nya**, karena orang yang membuka link itu akan melihat angka awal tersebut. Transaksi yang kamu catat sendiri tetap hanya ada di browser kamu.
