/* ==========================================================
   ai-tool-flow · i18n.js — pilihan bahasa Indonesia / English
   ----------------------------------------------------------
   Cara kerja: website ditulis dalam Bahasa Indonesia. Saat user
   memilih EN, setiap teks yang ada di kamus EN di bawah diganti.
   Mengubah teks Indonesia di HTML? Ubah juga kuncinya di sini.
   ========================================================== */
(function(){
var EN={
/* ---- navigasi & umum ---- */
"Tools":"Tools","Cara kerja":"How it works","FAQ":"FAQ","Tentang":"About","Kontak":"Contact","Masuk":"Log in","Coba gratis":"Try for free","Keluar":"Log out",
"Menu utama":"Main menu","Buka menu":"Open menu","ai-tool-flow beranda":"ai-tool-flow home","Ganti bahasa / Change language":"Change language / Ganti bahasa",
"← Kembali":"← Back","← Kembali ke beranda":"← Back to home","Kembali ke beranda":"Back to home",
/* ---- keuangan (DompetFlow) ---- */
/* reels v2 */
"Video mentah jadi reels viral":"Raw footage into viral reels","Subtitle otomatis dari suara, potong jeda, hook 3 detik, sampai caption. Semua diproses di browser kamu.":"Auto subtitles from speech, silence cuts, a 3-second hook, and captions. Everything runs in your browser.","🎙 Subtitle AI":"🎙 AI subtitles","✂️ Jump cut otomatis":"✂️ Auto jump cuts","🎨 Warna per pembicara":"🎨 Color per speaker","Langkah":"Steps","Brief & Gaya":"Brief & Style","Tujuan, gaya, subtitle":"Goal, style, subtitles","Video & Potong":"Video & Cuts","Upload, jeda, kunci":"Upload, silences, locks","Subtitle & Hook":"Subtitles & Hook","AI suara, edit teks":"Speech AI, edit text","Download & posting":"Download & post","MP4 / MOV / WebM · dari galeri HP juga bisa":"MP4 / MOV / WebM · phone gallery works too","📁 Pilih video":"📁 Choose video","← Kembali ke brief":"← Back to brief","← Kembali ke video":"← Back to video","← Kembali ke subtitle":"← Back to subtitles","Lanjut: subtitle & hook →":"Next: subtitles & hook →","Lanjut: render & caption →":"Next: render & caption →",
/* meme */
"🤣 Mode Meme":"🤣 Meme Mode","Klip meme (kodok ketawa, kaget, bingung, dll) diambil dari GIPHY atau dari file kamu sendiri, lalu otomatis diselipin di momen lucu: kata lucu, pertanyaan & kata penting. Plus suara lawak, layar goyang & teks meme.":"Meme clips (laughing frog, shocked, confused, etc.) from GIPHY or your own files, auto-inserted at funny moments: funny words, questions and key words. Plus funny sounds, screen shake and meme text.","Mode meme":"Meme mode","Mati":"Off","Banyak (chaos 🤪)":"Lots (chaos 🤪)","Cara tampil klip":"How clips appear","Layar penuh (selip)":"Full screen (cutaway)","Tempel di pojok":"Corner overlay","Teks meme besar (WKWKWK, HAH?!)":"Big meme text (LOL, WHAT?!)","Panjang klip maks":"Max clip length","Volume suara lawak":"Funny sound volume","Tes suara lawak":"Test funny sounds","🔎 Cari klip meme online":"🔎 Search meme clips online","Cari":"Search","mis. frog laughing":"e.g. frog laughing","Kapan muncul":"When it appears","🔑 API key GIPHY":"🔑 GIPHY API key","tempel API key GIPHY di sini":"paste your GIPHY API key here","📁 Klip meme kamu":"📁 Your meme clips","Punya klip sendiri (mis. kodok ketawa yang kamu simpan dari HP)? Upload di sini, suara aslinya ikut. Klip latar hijau? Nyalakan \"Hapus green screen\". Klip tersimpan di browser ini.":"Got your own clips (e.g. a laughing frog saved on your phone)? Upload them here and their original sound comes along. Green-background clip? Turn on \"Remove green screen\". Clips are saved in this browser.","Tambah klip (MP4 / WebM / PNG / JPG)":"Add clips (MP4 / WebM / PNG / JPG)","😂 Pas lucu / ketawa":"😂 On funny / laughs","😱 Pas kaget":"😱 On surprise","🤨 Pas bingung / nanya":"🤨 On confusion / questions","🎲 Kapan aja":"🎲 Anytime","🐸 Kodok ketawa":"🐸 Laughing frog","😂 Ngakak":"😂 LOL","😱 Kaget":"😱 Shocked","😳 Zoom dramatis":"😳 Dramatic zoom","🤨 Bingung":"🤨 Confused","🤔 Hmm":"🤔 Hmm","💀 Bruh":"💀 Bruh","👏 Tepuk tangan":"👏 Slow clap","🕺 Joget":"🕺 Dance","🟩 Green screen":"🟩 Green screen","Suara asli klip":"Clip's own sound","Suara lawak":"Funny sound","Hapus green screen":"Remove green screen","Hapus":"Delete","Upload":"Upload","Belum ada klip. Cari di atas atau upload klip kamu sendiri.":"No clips yet. Search above or upload your own.","Isi API key GIPHY dulu (gratis), lihat langkahnya di bawah kotak ini.":"Enter a GIPHY API key first (free); the steps are below this box.","Mencari…":"Searching…","API key GIPHY ditolak. Cek lagi key-nya.":"GIPHY rejected the API key. Please check it.","Batas pencarian GIPHY per jam habis. Coba lagi nanti.":"GIPHY's hourly search limit is used up. Try again later.","Tidak ketemu. Coba kata lain (bahasa Inggris lebih banyak hasilnya).":"Nothing found. Try other words (English gives more results).","Klip meme ditambahkan 🐸":"Meme clip added 🐸","Gagal mengambil klip. Coba lagi atau upload manual.":"Couldn't fetch the clip. Try again or upload it manually.","Muat lebih banyak":"Load more","Tidak bisa terhubung ke GIPHY. Cek internet kamu.":"Couldn't reach GIPHY. Check your internet.","Klip terlalu besar (maks 80 MB)":"Clip too large (max 80 MB)","Format tidak didukung, pakai MP4/WebM/PNG/JPG":"Unsupported format, use MP4/WebM/PNG/JPG","Gagal menyimpan klip di browser":"Couldn't save the clip in the browser","Stop preview dulu":"Stop the preview first","Klip meme + suara lawak":"Meme clips + funny sounds",
/* fin v3 */
"Data lama kamu masih ada":"Your old data is still here","Kembalikan":"Restore","Abaikan":"Dismiss","🕘 Kembalikan data":"🕘 Restore data","Kembalikan data":"Restore data","Cadangan otomatis yang tersimpan di browser ini. Pilih salah satu untuk mengembalikan transaksi, saldo, dan catatan crypto. Data sekarang ikut dicadangkan dulu, jadi aman.":"Automatic backups saved in this browser. Pick one to restore transactions, balance and crypto entries. Your current data is backed up first, so it's safe.","Pilih bulan":"Pick a month","Saldo awal":"Opening balance","Atur saldo awal":"Set opening balance","Uang yang sudah kamu punya sebelum mulai mencatat. Saldo sekarang = saldo awal + pemasukan − pengeluaran.":"Money you already had before you started tracking. Balance now = opening balance + income − expenses.","Saldo":"Balance",
/* reels link */
"🔗 Tempel link video (Google Drive, Dropbox, atau link .mp4)":"🔗 Paste a video link (Google Drive, Dropbox, or an .mp4 link)","Ambil video":"Get video","Atau upload file dari perangkat":"Or upload a file from your device","Klik / drop video · MP4 / MOV / WebM · di HP bisa langsung dari galeri":"Click / drop a video · MP4 / MOV / WebM · on mobile, pick from your gallery",
/* reels icons */
"API key GIPHY":"GIPHY API key","Salin prompt ReelsPro lengkap":"Copy full ReelsPro prompt","Mulai = posisi video":"Start = video position","Selesai = posisi video":"End = video position","Kunci bagian ini":"Lock this section","Jadikan hook":"Make it the hook","Buat subtitle otomatis":"Generate subtitles automatically","Buat subtitle dari naskah":"Create subtitles from script","Rapikan naskah pakai AI":"Tidy script with AI","Impor .json / .srt / .vtt":"Import .json / .srt / .vtt","Pilih pakai AI":"Pick with AI","Render 1080×1920":"Render 1080×1920","Stop":"Stop","Download video":"Download video","Download .zip (SRT + ASS)":"Download .zip (SRT + ASS)","Salin SRT":"Copy SRT","Salin ASS":"Copy ASS","Simpan cover (frame preview)":"Save cover (preview frame)","Buat caption & hashtag":"Write caption & hashtags","Salin ringkasan":"Copy summary","Preview":"Preview","Merapikan…":"Tidying…","Memilih…":"Choosing…","Menulis…":"Writing…","Ke awal":"To start","Layar penuh":"Fullscreen",
/* stepnav */
"Lanjut: upload video":"Next: upload video","Lanjut: subtitle & hook":"Next: subtitles & hook","Lanjut: render & caption":"Next: render & caption","Kembali ke brief":"Back to brief","Kembali ke video":"Back to video","Kembali ke subtitle":"Back to subtitles","Salin":"Copy",
/* crypto */
"Nama bursa baru":"New exchange name","mis. Indodax, Tokocrypto":"e.g. Indodax, Tokocrypto","mis. belanja bulanan, deposit Binance":"e.g. monthly groceries, Binance deposit","Bagian DompetFlow":"DompetFlow sections","💸 Keuangan harian":"💸 Daily finances","📈 Investasi crypto":"📈 Crypto investments","Investasi crypto":"Crypto investments","Win/Lose dihitung otomatis: saldo sekarang + total withdraw − total deposit.":"Win/Lose is calculated automatically: current balance + total withdrawals − total deposits.","📋 Tempel catatan":"📋 Paste notes","⚙️ Exchange":"⚙️ Exchanges","＋ Catat":"＋ Record","Mulai catat investasi crypto":"Start tracking your crypto investments","Tempel catatan kamu (format \"BINANCE : 5.000.000 + 2.000.000\"), nanti deposit, withdraw, dan saldo langsung terbaca. Atau tambah exchange satu per satu.":"Paste your notes (format \"BINANCE : 5.000.000 + 2.000.000\") and deposits, withdrawals, and balances are read instantly. Or add exchanges one by one.","＋ Tambah exchange":"＋ Add exchange","Total Win/Lose":"Total Win/Lose","Saldo sekarang":"Current balance","Total deposit":"Total deposits","Total withdraw":"Total withdrawals","Modal bersih (bukan saldo)":"Net capital (not a balance)","Saldo belum ditarik":"Balance not yet withdrawn","Rekap Win/Lose":"Win/Lose summary","Win/Lose per exchange":"Win/Lose by exchange","Perjalanan Win/Lose":"Win/Lose over time","Riwayat":"History","Update saldo":"Update balance","Nama exchange baru":"New exchange name","mis. Indodax, Tokocrypto, Bybit":"e.g. Indodax, Tokocrypto, Bybit","opsional":"optional","Tempel catatan crypto":"Paste crypto notes","Tempel catatan dengan bagian SALDO SEKARANG, DEPOSIT, dan WITHDRAW. Tiap angka yang dipisah + atau − dicatat sebagai transaksi sendiri.":"Paste notes with SALDO SEKARANG (balance), DEPOSIT, and WITHDRAW sections. Each number separated by + or − is saved as its own entry.","Tanggal transaksi":"Transaction date","Data lama":"Existing data","Ganti semua data crypto":"Replace all crypto data","Tambahkan ke data sekarang":"Add to current data","Impor":"Import","Kelola exchange":"Manage exchanges","Nama exchange, mis. Indodax":"Exchange name, e.g. Indodax",
"Reels":"Reels","Keuangan":"Finance","Baru: DompetFlow buat catat keuangan":"New: DompetFlow for tracking your money","💰 Catat keuangan":"💰 Track finances",
"DompetFlow · Keuangan":"DompetFlow · Finance",
"Satu akun, satu domain. Edit reels, atur keuangan, dan tools lain menyusul, tetap simpel dan langsung jadi.":"One account, one domain. Edit reels, manage your money, and more tools are coming, all simple and ready to use.",
"Catat pemasukan, pengeluaran, dan transfer antar dompet. Anggaran per kategori, grafik bulanan, insight otomatis, plus export ke Excel.":"Track income, expenses, and transfers between wallets. Category budgets, monthly charts, automatic insights, plus export to Excel.",
"Data keuangan saya disimpan di mana?":"Where is my finance data stored?",
"DompetFlow menyimpan catatan di browser perangkatmu, terpisah per akun. Pakai tombol Backup secara rutin, lalu Restore kalau pindah HP atau laptop. Export CSV bisa langsung dibuka di Excel atau Google Sheets.":"DompetFlow stores your records in your device's browser, separately for each account. Use Backup regularly, then Restore when you switch phones or laptops. The CSV export opens directly in Excel or Google Sheets.",
"DompetFlow · Keuangan · ai-tool-flow":"DompetFlow · Finance · ai-tool-flow",
"DompetFlow: catat pemasukan, pengeluaran, dompet, dan anggaran bulanan dengan grafik dan insight otomatis.":"DompetFlow: track income, expenses, wallets, and monthly budgets with charts and automatic insights.",
"Keuangan kamu, rapi dan ngalir.":"Your money, neat and flowing.","Pilih bulan":"Pick a month","Bulan sebelumnya":"Previous month","Bulan berikutnya":"Next month",
"＋ Transaksi":"＋ Transaction","Saldo total":"Total balance","Pemasukan":"Income","Pengeluaran":"Expenses","Selisih":"Net",
"Transaksi":"Transactions","Cari catatan / kategori":"Search notes / categories","Semua jenis":"All types","Transfer":"Transfer","Semua kategori":"All categories",
"Pengeluaran per kategori":"Spending by category","Anggaran bulan ini":"This month's budget","Atur":"Set","Dompet":"Wallets","Kelola":"Manage",
"Arus kas 6 bulan":"6-month cash flow","✦ Insight otomatis":"✦ Automatic insights","Data":"Data",
"⬇️ Export CSV (Excel)":"⬇️ Export CSV (Excel)","💾 Backup":"💾 Backup","♻️ Restore":"♻️ Restore","🗑 Hapus semua":"🗑 Delete all",
"Data tersimpan di browser ini untuk akunmu. Rutin backup supaya aman.":"Data is saved in this browser for your account. Back up regularly to stay safe.",
"Tambah transaksi":"Add transaction","Tutup":"Close","Jenis":"Type","Nominal":"Amount","Kategori":"Category","Tanggal":"Date","Ke dompet":"To wallet","Catatan":"Note",
"mis. makan siang, jual 3 pcs serum":"e.g. lunch, sold 3 serums","Hapus":"Delete","Simpan":"Save",
"Anggaran bulanan":"Monthly budgets","Isi batas per kategori. Kosongkan kalau tidak pakai anggaran.":"Set a limit per category. Leave blank for no budget.",
"Kelola dompet":"Manage wallets","Nama dompet baru, mis. BCA / GoPay":"New wallet name, e.g. BCA / GoPay","Saldo awal":"Opening balance","Tambah":"Add",
"Yakin?":"Are you sure?","Batal":"Cancel","Ya, hapus":"Yes, delete",
"Keuangan pribadi":"Personal finance","DompetFlow beranda":"DompetFlow home","Masuk ke DompetFlow":"Log in to DompetFlow","Catatan keuangan pribadimu, aman di akunmu.":"Your personal finance records, safe in your account.",
"Buat akun DompetFlow":"Create a DompetFlow account","Sekali daftar, langsung bisa catat keuangan.":"Sign up once and start tracking right away.","Daftar":"Sign up","Bagian dari ai-tool-flow":"Part of ai-tool-flow",
"DompetFlow · Keuangan":"DompetFlow · Finance","Masuk · DompetFlow":"Log in · DompetFlow","Daftar · DompetFlow":"Sign up · DompetFlow",
"Daftar gratis dan mulai edit reels otomatis.":"Sign up free and start editing reels automatically.","Masuk · ReelsPro AI":"Log in · ReelsPro AI","Daftar · ReelsPro AI":"Sign up · ReelsPro AI","ReelsPro AI beranda":"ReelsPro AI home",
"Masuk dulu buat lanjut.":"Log in to continue.",
/* ---- reels: subtitle otomatis & viral ---- */
"Kotak highlight (viral)":"Highlight box (viral)","1 kata besar (viral)":"1 big word (viral)","Warna beda per pembicara":"Different color per speaker","Emoji otomatis 😍":"Auto emoji 😍",
"Judul hook di atas (3 dtk)":"Hook title on top (3 s)","Kilat putih di tiap cut (gaya energik)":"White flash on each cut (energetic style)","Progress bar di atas":"Progress bar on top",
"📝 Transkrip manual (cadangan)":"📝 Manual transcript (backup)",
"Kalau hasil otomatis ada yang salah dengar, perbaiki langsung di daftar potongan di bawah. Atau tempel naskah di sini. Bisa juga impor":"If the automatic result misheard something, fix it right in the subtitle list below. Or paste your script here. You can also import",
"🤖 Subtitle otomatis dari suara":"🤖 Automatic subtitles from speech",
"AI mendengarkan video, menulis subtitle per kata, dan mengenali siapa yang bicara. Semua diproses di perangkatmu. Pertama kali pakai, model AI diunduh sekali (±80–250 MB), lalu tersimpan di browser.":"AI listens to your video, writes word-by-word subtitles, and recognizes who is speaking. Everything runs on your device. The first time, the AI model is downloaded once (±80–250 MB) and then kept in your browser.",
"Model":"Model","Cepat (±80 MB)":"Fast (±80 MB)","Akurat (±250 MB)":"Accurate (±250 MB)","Deteksi pembicara (warna beda)":"Detect speakers (different colors)","Jalan otomatis setelah upload":"Run automatically after upload",
"🎙 Buat subtitle otomatis":"🎙 Generate subtitles automatically","Paling bagus di Chrome/Edge laptop. Bahasa mengikuti pilihan di Brief.":"Works best in Chrome/Edge on a laptop. Language follows your Brief setting.",
"🗣 Pembicara":"🗣 Speakers","Tiap orang punya warna tulisan sendiri. Ganti nama/warna di sini. Salah orang? Klik label nama di potongan subtitle untuk menggantinya.":"Each person gets their own text color. Change names/colors here. Wrong person? Click the name label on a subtitle line to switch it.",
"Reset warna":"Reset colors","Nama pembicara":"Speaker name","Ganti pembicara":"Change speaker",
"Subtitle otomatis jadi ✓":"Automatic subtitles ready ✓","Mesin subtitle otomatis gagal dimuat":"The automatic subtitle engine failed to load",
/* ---- footer ---- */
"Kerja kreatif, ngalir pakai AI.":"Creative work that flows with AI.","Alat AI buat kreator, UMKM, dan seller.":"AI tools for creators, small businesses, and sellers.",
"(segera)":"(soon)","Perusahaan":"Company","Legal & Sosial":"Legal & Social","Kebijakan Privasi":"Privacy Policy","Syarat & Ketentuan":"Terms & Conditions",
"Dibuat dengan ✦ di Indonesia":"Made with ✦ in Indonesia",
/* ---- beranda ---- */
"ai-tool-flow · AI tools that flow":"ai-tool-flow · AI tools that flow",
"Kumpulan alat AI buat kreator, UMKM, dan seller. Coba ReelsPro AI: edit video mentah jadi reels TikTok/IG otomatis dengan subtitle karaoke.":"AI tools for creators, small businesses, and sellers. Try ReelsPro AI: turn raw footage into TikTok/IG reels automatically, with karaoke subtitles.",
"Baru: ReelsPro AI udah bisa dipakai":"New: ReelsPro AI is live",
"Kerja kreatif, ngalir pakai AI. Kumpulan alat AI buat kreator, UMKM, dan seller. Upload, klik, beres, langsung siap posting.":"Creative work that flows with AI. A set of AI tools for creators, small businesses, and sellers. Upload, click, done. Ready to post.",
"🎬 Edit reels sekarang":"🎬 Edit reels now","Lihat semua tools":"See all tools","di browser":"in your browser","upload ke server":"server uploads","Gratis":"Free","dicoba":"to try",
"@kamu · Jerawat aku hilang dalam 7 hari ✨ #skincare":"@you · My acne cleared in 7 days ✨ #skincare",
"✂️ 14 jeda dipotong":"✂️ 14 pauses cut","🪝 Hook di detik 0":"🪝 Hook at second 0","💬 Subtitle karaoke":"💬 Karaoke subtitles",
"Satu tempat, banyak alat AI":"One place, many AI tools","yang bikin kerja":"that make work","ngalir":"flow",
"Mulai dari video pendek. Tools lain menyusul, tetap simpel dan langsung jadi.":"Starting with short-form video. More tools are coming, all simple and ready to use.",
"● Live":"● Live","Segera":"Soon","Buka tool →":"Open tool →",
"Edit video mentah jadi reels TikTok, IG, atau Shorts. Jeda dipotong, hook dipasang, subtitle karaoke, caption dan hashtag langsung jadi.":"Turn raw footage into TikTok, IG, or Shorts reels. Pauses cut, hook placed, karaoke subtitles, captions and hashtags done for you.",
"Caption jualan, hook, dan hashtag dari satu foto atau link produk. Sesuai gaya brand kamu.":"Sales captions, hooks, and hashtags from a single product photo or link. In your brand's voice.",
"Cover reels dan thumbnail YouTube yang bikin orang berhenti scroll, dalam hitungan detik.":"Scroll-stopping reel covers and YouTube thumbnails, in seconds.",
"Tiga langkah, tanpa skill editing.":"Three steps, no editing skills needed.",
"Upload video mentah":"Upload raw footage","Rekam pakai HP seperti biasa, nggak perlu rapi. Video diproses langsung di browser kamu.":"Shoot on your phone as usual, no need to be perfect. The video is processed right in your browser.",
"Isi brief singkat":"Fill in a short brief","Tujuan, gaya, hook, warna subtitle, sama CTA. Sekali isi, otomatis tersimpan.":"Goal, style, hook, subtitle color, and CTA. Fill it once, it's saved automatically.",
"Render & posting":"Render & post","Download video 1080×1920 plus subtitle SRT, caption, dan hashtag. Tinggal upload.":"Download a 1080×1920 video plus SRT subtitles, captions, and hashtags. Just upload.",
"Editor reels yang ngerti":"A reels editor that understands","retensi":"retention",
"Dibangun dengan standar kreator top: 3 detik pertama wajib nendang, setiap detik harus punya alasan buat ada.":"Built to top-creator standards: the first 3 seconds must hit, and every second has to earn its place.",
"Potong jeda mati & filler otomatis":"Auto-cut dead air & filler words","Hook terkuat dipindah ke detik 0":"Strongest hook moved to second 0","Subtitle karaoke, ALL CAPS, warna brand":"Karaoke subtitles, ALL CAPS, brand colors",
"Zoom dinamis & punch-in":"Dynamic zoom & punch-ins","Ejaan merek selalu benar":"Brand names always spelled right","Musik + SFX dengan ducking":"Music + SFX with ducking",
"CTA akhir & watermark logo":"End CTA & logo watermark","Caption + 15 hashtag siap pakai":"Caption + 15 ready-to-use hashtags","Coba ReelsPro AI →":"Try ReelsPro AI →",
"Contoh ringkasan edit":"Sample edit summary","Durasi awal":"Original length","Durasi akhir":"Final length","Jeda & filler dibuang":"Pauses & filler removed","38 dtk":"38 sec",
"\"Jerawat aku hilang…\"":"\"My acne cleared…\"",
"Pertanyaan yang sering muncul":"Frequently asked questions",
"Apakah video saya diupload ke server?":"Is my video uploaded to a server?",
"Nggak. ReelsPro AI memproses video langsung di browser kamu, jadi file nggak pernah keluar dari perangkatmu.":"No. ReelsPro AI processes the video right in your browser, so the file never leaves your device.",
"Bisa dipakai di HP?":"Does it work on mobile?",
"Bisa dibuka di HP, tapi untuk render video panjang paling lancar pakai Chrome di laptop atau PC.":"It opens on mobile, but longer renders run smoothest in Chrome on a laptop or PC.",
"Subtitle-nya otomatis dari suara?":"Are subtitles generated from the audio?",
"Ya. Begitu video diupload, AI mendengarkan suaranya dan menulis subtitle per kata, lengkap dengan timing-nya. Kalau ada lebih dari satu orang yang bicara, tiap orang dapat warna tulisan berbeda. Semua diproses di perangkatmu, dan model AI diunduh sekali saat pertama dipakai.":"Yes. Once you upload a video, the AI listens to the audio and writes word-by-word subtitles with timing. If more than one person speaks, each gets a different text color. Everything runs on your device, and the AI model downloads once on first use.",
"Bisa ambil video dari link YouTube, TikTok, atau IG?":"Can I use a YouTube, TikTok, or IG link?",
"Tempel link-nya di ReelsPro, nanti muncul langkah resmi untuk download video":"Paste the link in ReelsPro and you'll see the official steps to download",
"milikmu sendiri":"your own",
"dari platform itu (misalnya YouTube Studio → Download). Setelah tersimpan, tinggal upload. Kami nggak menyedot video langsung dari platform karena dilarang aturan platform dan rawan hak cipta.":"video from that platform (e.g. YouTube Studio → Download). Once saved, just upload it. We don't pull videos directly from platforms because their rules forbid it and it risks copyright issues.",
"Boleh pakai musik sendiri?":"Can I use my own music?",
"Boleh. Upload file musik bebas royalti atau milikmu sendiri, atau tambahkan musik trending langsung dari aplikasi TikTok/IG saat posting.":"Yes. Upload a royalty-free or your own music file, or add trending sounds in the TikTok/IG app when posting.",
"Hasil videonya formatnya apa?":"What format is the final video?",
"MP4 1080×1920 di Chrome dan Safari versi baru. Di browser yang belum mendukung, hasilnya WebM.":"MP4 1080×1920 in recent Chrome and Safari. Browsers without MP4 support produce WebM.",
"Berapa biayanya?":"How much does it cost?","Saat ini gratis dicoba. Info paket akan diumumkan di halaman ini.":"It's free to try right now. Plans will be announced on this page.",
"Video mentah hari ini,":"Raw footage today,","reels siap posting hari ini juga.":"ready-to-post reels today.",
"Nggak perlu skill editing. Biar AI yang beresin, kamu fokus bikin konten.":"No editing skills needed. Let AI handle it while you focus on creating.",
"🎬 Mulai edit gratis":"🎬 Start editing free",
/* ---- tentang ---- */
"Tentang · ai-tool-flow":"About · ai-tool-flow",
"ai-tool-flow membangun alat AI yang simpel buat kreator, UMKM, dan seller Indonesia. Kenali misi, nilai, dan rencana kami.":"ai-tool-flow builds simple AI tools for Indonesian creators, small businesses, and sellers. Meet our mission, values, and plans.",
"Tentang kami":"About us","Bikin AI terasa":"Making AI feel",", bukan ribet.":", not complicated.",
"ai-tool-flow lahir dari satu masalah sederhana: bikin konten itu makan waktu. Edit video, nulis caption, bikin cover. Kami membangun alat AI yang menyelesaikan pekerjaan itu dalam beberapa klik.":"ai-tool-flow started from one simple problem: making content takes time. Editing video, writing captions, designing covers. We build AI tools that get that work done in a few clicks.",
"Gesit":"Fast","Hasil dalam hitungan menit. Tanpa tutorial panjang, tanpa istilah teknis.":"Results in minutes. No long tutorials, no jargon.",
"Ramah":"Friendly","Bahasa santai, dibuat untuk kreator dan pelaku usaha Indonesia.":"Casual language, made for Indonesian creators and business owners.",
"Cerdas":"Smart","Standar kreator top: hook kuat, subtitle rapi, retensi penonton nomor satu.":"Top-creator standards: strong hooks, clean subtitles, audience retention first.",
"Arti logo kami":"What our logo means",
"Dua titik yang disambung garis alir melambangkan alur kerja, dari bahan mentah ke hasil jadi. Kilau ✦ di sampingnya adalah AI yang bekerja di tengah alur itu. Gradient pink ke violet menggambarkan energi kreator.":"Two dots joined by a flowing line represent a workflow, from raw material to finished result. The ✦ sparkle is the AI working along that flow. The pink-to-violet gradient captures creator energy.",
"Roadmap":"Roadmap","Sekarang":"Now","Berikutnya":"Next","Nanti":"Later",
"ReelsPro AI: editor reels otomatis dengan subtitle karaoke, hook, dan caption.":"ReelsPro AI: an automatic reels editor with karaoke subtitles, hooks, and captions.",
"Transkripsi suara otomatis di ReelsPro, lalu CaptionFlow untuk caption jualan.":"Automatic speech transcription in ReelsPro, then CaptionFlow for sales captions.",
"ThumbFlow untuk cover & thumbnail, plus akun untuk menyimpan brand kit kamu.":"ThumbFlow for covers & thumbnails, plus accounts to store your brand kit.",
/* ---- kontak ---- */
"Kontak · ai-tool-flow":"Contact · ai-tool-flow",
"Hubungi tim ai-tool-flow lewat email, WhatsApp, atau media sosial. Kami senang dengar masukan dan ide kamu.":"Reach the ai-tool-flow team by email, WhatsApp, or social media. We'd love to hear your feedback and ideas.",
"Ngobrol sama kami.":"Talk to us.","Ada pertanyaan, ide fitur, atau mau kerja sama? Kirim pesan. Kami biasanya balas dalam 1×24 jam kerja.":"Questions, feature ideas, or partnership inquiries? Send a message. We usually reply within one business day.",
"Kirim pesan":"Send a message","Nama":"Name","Email kamu":"Your email","Topik":"Topic","Pertanyaan":"Question","Ide fitur":"Feature idea","Lapor masalah":"Report a problem","Kerja sama":"Partnership",
"Pesan":"Message","Kirim lewat email ✉️":"Send via email ✉️","Tombol ini membuka aplikasi email kamu dengan pesan yang sudah terisi.":"This button opens your email app with the message pre-filled.",
/* ---- privasi ---- */
"Kebijakan Privasi · ai-tool-flow":"Privacy Policy · ai-tool-flow",
"Kebijakan privasi ai-tool-flow: video kamu diproses di perangkatmu sendiri dan tidak diupload ke server kami.":"ai-tool-flow privacy policy: your video is processed on your own device and is never uploaded to our servers.",
"Legal":"Legal","Singkatnya: video kamu tetap di perangkatmu.":"In short: your video stays on your device.","Terakhir diperbarui: 26 November 2026":"Last updated: November 26, 2026",
"1. Data yang kami proses":"1. Data we process","ReelsPro AI memproses video, audio, musik, dan logo yang kamu pilih":"ReelsPro AI processes the video, audio, music, and logo you choose",
"langsung di browser kamu":"directly in your browser",". File tersebut tidak dikirim atau disimpan di server ai-tool-flow.":". Those files are never sent to or stored on ai-tool-flow servers.",
"2. Data yang tersimpan di perangkatmu":"2. Data stored on your device",
"Isi brief (tujuan, gaya, warna, CTA, dan sejenisnya) disimpan di penyimpanan lokal browser (localStorage) supaya tidak perlu diisi ulang. Kamu bisa menghapusnya kapan saja lewat pengaturan browser.":"Your brief (goal, style, colors, CTA, and so on) is saved in your browser's local storage (localStorage) so you don't have to re-enter it. You can clear it any time in your browser settings.",
"3. Fitur AI":"3. AI features",
"Saat kamu memakai fitur AI (misalnya membuat caption atau merapikan naskah), teks yang diperlukan, seperti naskah dan brief, dikirim ke penyedia layanan AI untuk diproses. Video tidak ikut dikirim.":"When you use AI features (such as writing captions or tidying a script), the necessary text, like your script and brief, is sent to an AI provider for processing. Your video is never sent.",
"4. Layanan pihak ketiga":"4. Third-party services","Penyedia hosting website (log akses standar seperti alamat IP dan waktu kunjungan).":"The website hosting provider (standard access logs such as IP address and visit time).",
"CDN untuk library pembuat file zip (cdnjs.cloudflare.com).":"A CDN for the zip-file library (cdnjs.cloudflare.com).","5. Kontak":"5. Contact","Pertanyaan soal privasi? Email ke":"Privacy questions? Email",
"Catatan untuk pemilik website: halaman ini adalah template awal. Tinjau dan sesuaikan dengan layanan yang benar-benar kamu pakai (analytics, pembayaran, dan lain-lain) sebelum dipakai resmi.":"Note for the site owner: this page is a starting template. Review and adjust it to the services you actually use (analytics, payments, etc.) before publishing it officially.",
/* ---- syarat ---- */
"Syarat & Ketentuan · ai-tool-flow":"Terms & Conditions · ai-tool-flow","Syarat dan ketentuan penggunaan alat AI di ai-tool-flow.com.":"Terms and conditions for using the AI tools on ai-tool-flow.com.",
"Aturan main sederhana supaya semua nyaman.":"Simple ground rules so everyone's comfortable.","1. Penggunaan layanan":"1. Using the service",
"Dengan memakai ai-tool-flow, kamu setuju memakai layanan ini untuk tujuan yang sah dan sesuai hukum yang berlaku di Indonesia.":"By using ai-tool-flow, you agree to use this service for lawful purposes in line with the laws of Indonesia.",
"2. Konten milikmu":"2. Your content","Video, audio, dan materi yang kamu olah tetap milikmu. Kamu bertanggung jawab memastikan punya hak atas konten tersebut, termasuk musik dan logo.":"The video, audio, and materials you edit remain yours. You're responsible for making sure you have the rights to that content, including music and logos.",
"3. Konten yang dilarang":"3. Prohibited content","Konten yang melanggar hukum, SARA, pornografi, atau ujaran kebencian.":"Content that is illegal, discriminatory, pornographic, or hateful.",
"Deepfake atau perubahan wajah/suara orang lain tanpa izin.":"Deepfakes or altering someone else's face/voice without permission.","Klaim menyesatkan, termasuk klaim kesehatan atau hasil produk yang tidak benar.":"Misleading claims, including false health or product-result claims.",
"Musik atau materi berhak cipta tanpa izin.":"Copyrighted music or material used without permission.","4. Hasil AI":"4. AI output",
"Hasil dari AI (subtitle, caption, hashtag, saran hook) bisa saja kurang tepat. Periksa kembali sebelum dipublikasikan.":"AI output (subtitles, captions, hashtags, hook suggestions) may be inaccurate. Double-check before publishing.",
"5. Ketersediaan layanan":"5. Service availability","Layanan disediakan \"sebagaimana adanya\". Fitur dapat berubah, ditambah, atau dihentikan sewaktu-waktu.":"The service is provided \"as is\". Features may change, be added, or be discontinued at any time.",
"6. Kontak":"6. Contact","Pertanyaan? Email ke":"Questions? Email",
"Catatan untuk pemilik website: halaman ini adalah template awal, bukan nasihat hukum. Sebaiknya ditinjau ahli hukum sebelum layanan berbayar diluncurkan.":"Note for the site owner: this page is a starting template, not legal advice. Have it reviewed by a lawyer before launching paid services.",
/* ---- masuk & daftar ---- */
"Masuk · ai-tool-flow":"Log in · ai-tool-flow","Masuk ke akun ai-tool-flow untuk mulai bikin reels dengan ReelsPro AI.":"Log in to your ai-tool-flow account to start making reels with ReelsPro AI.",
"Daftar · ai-tool-flow":"Sign up · ai-tool-flow","Daftar gratis di ai-tool-flow dan mulai edit reels otomatis dengan ReelsPro AI.":"Sign up free at ai-tool-flow and start editing reels automatically with ReelsPro AI.",
"Selamat datang lagi 👋":"Welcome back 👋","Masuk dulu buat lanjut bikin reels.":"Log in to keep making reels.","Mode demo: akun hanya tersimpan di browser ini.":"Demo mode: accounts are only stored in this browser.",
"Password":"Password","Lihat password":"Show password","Lupa password?":"Forgot password?","Belum punya akun?":"Don't have an account?","Daftar gratis":"Sign up free",
"kamu@email.com":"you@email.com","Minimal 6 karakter":"At least 6 characters","Daftar gratis ✨":"Sign up free ✨","Satu akun untuk semua tools ai-tool-flow.":"One account for every ai-tool-flow tool.",
"Ulangi password":"Repeat password","Saya setuju dengan":"I agree to the","Syarat":"Terms","Privasi":"Privacy","Buat akun":"Create account","Sudah punya akun?":"Already have an account?","Nama kamu":"Your name",
"Email ini sudah terdaftar. Silakan masuk.":"This email is already registered. Please log in.","Email atau password salah.":"Wrong email or password.",
"Cek email kamu untuk konfirmasi akun, lalu masuk.":"Check your email to confirm your account, then log in.","Gagal terhubung. Cek koneksi internet kamu.":"Couldn't connect. Check your internet connection.",
"Reset password belum tersedia di mode demo.":"Password reset isn't available in demo mode.","Isi email dulu, lalu klik Lupa password.":"Enter your email first, then click Forgot password.",
"Link reset password sudah dikirim ke email kamu.":"A password reset link has been sent to your email.","Format email belum benar.":"That email address doesn't look right.","Password minimal 6 karakter.":"Password must be at least 6 characters.",
"Nama wajib diisi.":"Name is required.","Password tidak sama.":"Passwords don't match.","Centang persetujuan Syarat & Privasi dulu.":"Please agree to the Terms & Privacy first.","Berhasil! Mengalihkan…":"Success! Redirecting…",
/* ---- 404 ---- */
"Halaman tidak ditemukan · ai-tool-flow":"Page not found · ai-tool-flow","Halaman yang kamu cari tidak ditemukan.":"The page you're looking for wasn't found.",
"Waduh, halamannya nggak ngalir ke sini.":"Oops, this page didn't flow here.","Halaman yang kamu cari sudah pindah atau nggak ada.":"The page you're looking for has moved or doesn't exist.","Buka ReelsPro AI":"Open ReelsPro AI",
/* ================= APP REELSPRO ================= */
"ReelsPro AI — ai-tool-flow":"ReelsPro AI — ai-tool-flow","ReelsPro AI by ai-tool-flow: edit video mentah jadi reels TikTok/IG otomatis. Potong jeda, hook, subtitle karaoke, caption.":"ReelsPro AI by ai-tool-flow: turn raw footage into TikTok/IG reels automatically. Pause cutting, hooks, karaoke subtitles, captions.",
"· Kerja kreatif, ngalir pakai AI":"· Creative work that flows with AI","AI: mode template":"AI: template mode","AI: memeriksa…":"AI: checking…","AI: aktif ✨":"AI: active ✨",
"1 · Brief & Gaya":"1 · Brief & Style","2 · Video & Potong":"2 · Video & Cuts","3 · Subtitle & Hook":"3 · Subtitles & Hook","4 · Render & Caption":"4 · Render & Caption",
"🎯 Brief":"🎯 Brief","Isi sekali, semua tahap editing ikut brief ini. Tersimpan otomatis di browser kamu.":"Fill it once and every editing step follows this brief. Saved automatically in your browser.",
"Tujuan video":"Video goal","Platform":"Platform","Semua":"All","Gaya editing":"Editing style","Energik & cepat":"Energetic & fast","Clean & elegan":"Clean & elegant","Cinematic":"Cinematic",
"Lucu & meme":"Funny & meme","Estetik soft":"Soft aesthetic","Podcast style":"Podcast style","Storytelling":"Storytelling","Durasi min (dtk)":"Min length (sec)","Durasi maks (dtk)":"Max length (sec)",
"Kalimat hook (kosongkan = pilih sendiri / pakai AI)":"Hook line (leave empty = pick manually / use AI)","💬 Subtitle":"💬 Subtitles","Bahasa":"Language","Indonesia":"Indonesian","Inggris":"English","Ikuti video":"Match video",
"Gaya":"Style","Karaoke highlight":"Karaoke highlight","Per kata pop-up":"Word-by-word pop-up","Simpel putih":"Simple white","Warna highlight":"Highlight color","Font":"Font","Kata per tampilan":"Words per caption",
"ALL CAPS":"ALL CAPS","Ukuran font":"Font size","Posisi vertikal":"Vertical position","Tampilkan zona aman UI":"Show app UI safe zones","Kata yang wajib benar ejaannya (pisah koma)":"Words that must be spelled exactly (comma-separated)",
"🎨 Visual & 🎵 Audio":"🎨 Visual & 🎵 Audio","Reframe 9:16":"Reframe 9:16","Crop ke subjek":"Crop to subject","Fit + latar blur":"Fit + blurred background","Fokus horizontal":"Horizontal focus",
"Musik":"Music","Dramatis":"Dramatic","Tanpa musik":"No music","File musik (bebas royalti / punyamu)":"Music file (royalty-free / your own)","Volume musik":"Music volume","SFX":"SFX",
"Tidak":"None","Secukupnya":"Moderate","Banyak":"Lots","Logo / watermark":"Logo / watermark","Posisi logo":"Logo position","Tidak ada":"None","Kiri atas":"Top left","Kanan atas":"Top right",
"📣 CTA, Larangan & Output":"📣 CTA, Don'ts & Output","Teks CTA di akhir":"End CTA text","Durasi CTA (dtk)":"CTA length (sec)","🚫 Jangan":"🚫 Don't","Output yang diinginkan":"Desired output",
"📋 Salin prompt ReelsPro lengkap":"📋 Copy full ReelsPro prompt","Lanjut: upload video →":"Next: upload video →",
"📁 Video mentah":"📁 Raw footage","Video diproses di browser kamu. Nggak ada file yang diunggah ke server.":"Video is processed in your browser. No files are uploaded to a server.",
"Klik atau drop video di sini":"Click or drop a video here","MP4 / MOV / WebM · di HP bisa langsung dari galeri":"MP4 / MOV / WebM · on mobile, pick straight from your gallery",
"Atau tempel link video kamu (YouTube, TikTok, Instagram, Facebook, Google Drive)":"Or paste your video link (YouTube, TikTok, Instagram, Facebook, Google Drive)","Cek link":"Check link",
"✂️ Potong jeda mati otomatis":"✂️ Auto-cut dead air","Bagian yang ada suaranya disimpan, jeda panjang dibuang (jump cut). Klik blok di waveform untuk menyalakan/mematikan bagian tertentu.":"Parts with speech are kept, long pauses are removed (jump cuts). Click a block on the waveform to switch a section on or off.",
"Sensitivitas suara":"Voice sensitivity","Buang jeda lebih dari":"Remove pauses longer than","Dipakai":"Kept","Dibuang":"Removed","Dikunci":"Locked",
"🔒 Kunci bagian (jangan dipotong) & hook manual":"🔒 Lock sections (never cut) & manual hook","Pakai buat before-after atau bagian visual tanpa suara. Putar video di atas, lalu ambil posisinya.":"Use this for before-afters or silent visual parts. Play the video above, then grab the position.",
"Mulai (dtk)":"Start (sec)","Selesai (dtk)":"End (sec)","Label":"Label","⏱ Mulai = posisi video":"⏱ Start = video position","⏱ Selesai = posisi video":"⏱ End = video position",
"🔒 Kunci bagian ini":"🔒 Lock this section","🪝 Jadikan hook":"🪝 Make it the hook","Jadikan hook":"Make it the hook","Hapus":"Remove",
"📝 Transkrip":"📝 Transcript","Browser belum bisa mengenali suara otomatis. Tempel apa yang kamu ucapkan di video, dan timing-nya diperkirakan dari gelombang suara. Mau sinkron per kata yang presisi? Impor":"The browser can't recognize speech automatically yet. Paste what you say in the video, and timing is estimated from the audio waveform. Want precise word-level sync? Import",
"(word timestamps) atau":"(word timestamps) or","Naskah ucapan (urut sesuai video)":"Spoken script (in video order)","✅ Buat subtitle dari naskah":"✅ Create subtitles from script",
"✨ Rapikan naskah pakai AI":"✨ Tidy script with AI","📥 Impor .json / .srt / .vtt":"📥 Import .json / .srt / .vtt","Filler yang dibuang dari subtitle (pisah koma)":"Filler words removed from subtitles (comma-separated)",
"Potong filler dari video juga (hanya kalau impor JSON per kata)":"Also cut filler from the video (word-level JSON import only)",
"🪝 Hook (3 detik pertama)":"🪝 Hook (first 3 seconds)","Kalimat hook":"Hook line","Cari & pasang":"Find & apply","✨ Pilih pakai AI":"✨ Pick with AI","Hapus hook":"Remove hook",
"Belum ada hook. Video mulai dari awal.":"No hook yet. The video starts from the beginning.","✏️ Edit potongan subtitle":"✏️ Edit subtitle chunks",
"Ubah teks langsung. 🪝 menjadikan kalimat itu hook. Potongan yang pudar sudah tidak ada di video akhir.":"Edit text directly. 🪝 makes that sentence the hook. Faded chunks are no longer in the final video.",
"Belum ada subtitle. Tempel naskah lalu klik \"Buat subtitle\".":"No subtitles yet. Paste a script, then click \"Create subtitles\".",
"🎬 Render video final":"🎬 Render final video","Render jalan real-time (durasi render = durasi video). Biarkan tab ini tetap terbuka dan terlihat selama proses.":"Rendering runs in real time (render time = video length). Keep this tab open and visible during the process.",
"🎬 Render 1080×1920":"🎬 Render 1080×1920","⏹ Stop":"⏹ Stop","⬇️ Download video":"⬇️ Download video","💬 File subtitle":"💬 Subtitle files","⬇️ Download .zip (SRT + ASS)":"⬇️ Download .zip (SRT + ASS)",
"📋 Salin SRT":"📋 Copy SRT","📋 Salin ASS":"📋 Copy ASS","🖼 Simpan cover (frame preview)":"🖼 Save cover (preview frame)","✍️ Caption, hashtag & cover":"✍️ Caption, hashtags & cover",
"✨ Buat caption & hashtag":"✨ Write caption & hashtags","📋 Ringkasan edit":"📋 Edit summary","📋 Salin ringkasan":"📋 Copy summary","▶ Preview":"▶ Preview","⏸ Stop":"⏸ Stop","Potongan":"Cuts",
"ReelsPro AI · produk dari":"ReelsPro AI · a product of","· Video diproses di perangkatmu ·":"· Video is processed on your device ·",
"Contoh: Jujur ya, jerawat aku hilang dalam 7 hari. Eee jadi gini, aku pakai serum GlowLab yang ada niacinamide-nya…":"Example: Honestly, my acne cleared in 7 days. Umm so, I used the GlowLab serum with niacinamide…",
"Caption 1":"Caption 1","Caption 2":"Caption 2","Caption 3":"Caption 3","Hashtag":"Hashtags","Rekomendasi cover":"Cover recommendation",
"✨ Merapikan…":"✨ Tidying…","✨ Memilih…":"✨ Picking…","✨ Menulis…":"✨ Writing…","Upload video di tab 2":"Upload a video in tab 2",
/* link guide */
"📥 Ambil video kamu dari YouTube":"📥 Get your video from YouTube","📥 Ambil video kamu dari TikTok":"📥 Get your video from TikTok","📥 Ambil video kamu dari Instagram":"📥 Get your video from Instagram",
"📥 Ambil video kamu dari Facebook":"📥 Get your video from Facebook","📥 Ambil video kamu dari Google Drive":"📥 Get your video from Google Drive","🔗 Link file video langsung":"🔗 Direct video file link",
"🤔 Platform belum dikenali":"🤔 Platform not recognized","Setelah file tersimpan, video diproses di perangkatmu. Nggak ada yang diupload ke server.":"Once the file is saved, the video is processed on your device. Nothing is uploaded to a server.",
/* toast & pesan */
"Disalin ✓":"Copied ✓","Gagal menyalin":"Copy failed","Tersimpan ✓":"Saved ✓","Download dibatalkan":"Download canceled","Tunggu sebentar lalu coba lagi":"Wait a moment and try again",
"Buka di browser/komputer untuk menyimpan file":"Open in a browser/computer to save the file","File harus video":"The file must be a video","Video tidak bisa dibuka browser ini":"This browser can't open the video",
"Bagian dipakai lagi":"Section restored","Bagian dibuang":"Section removed","Klik ▶ lagi untuk memutar":"Click ▶ again to play","Upload video dulu di tab 2":"Upload a video in tab 2 first",
"Tidak ada bagian yang dipakai":"No sections are kept","Render selesai 🎉":"Render complete 🎉","Render dihentikan":"Render stopped","Hook dipasang 🪝":"Hook applied 🪝","Musik dipasang 🎵":"Music added 🎵",
"Isi mulai & selesai dengan benar":"Enter a valid start and end","Bagian dikunci 🔒":"Section locked 🔒","Naskah masih kosong":"The script is empty","Subtitle dibuat ✓":"Subtitles created ✓",
"Subtitle dibuat + hook ditemukan 🪝":"Subtitles created + hook found 🪝","Subtitle dibuat. Kalimat hook tidak ketemu di naskah":"Subtitles created. The hook line wasn't found in the script",
"Naskah dirapikan ✨":"Script tidied ✨","Buat subtitle dulu":"Create subtitles first","Kalimat tidak ketemu di transkrip":"That line wasn't found in the transcript",
"Belum ada subtitle":"No subtitles yet","Library zip gagal dimuat, pakai tombol Salin":"The zip library didn't load, use the Copy buttons","Caption dibuat (template)":"Caption created (template)",
"Caption siap ✨":"Caption ready ✨","AI gagal, pakai template":"AI failed, using template","Tempel link dulu":"Paste a link first"
};
/* Pola untuk teks dinamis */
var PAT=[
 [/^Subtitle otomatis jadi ✓ (\d+) pembicara terdeteksi$/,function(m,a){return 'Automatic subtitles ready ✓ '+a+' speakers detected'}],
 [/^Hook aktif: (.+?) "(.*)" → tampil di detik 0$/,'Active hook: $1 "$2" → shown at second 0'],
 [/^(\d+) potongan subtitle · (\d+) filler dibuang · sumber: (.*)$/,function(m,a,b,c){return a+' subtitle chunks · '+b+' fillers removed · source: '+({'naskah (timing perkiraan)':'script (estimated timing)','JSON per kata':'word-level JSON'}[c]||c)}],
 [/^(.*) · (\d+) bagian bersuara terdeteksi$/,'$1 · $2 speech sections detected'],[/^(.*) · menganalisis audio…$/,'$1 · analyzing audio…'],
 [/^(.*) · audio tidak bisa dianalisis, seluruh video dipakai$/,"$1 · audio couldn't be analyzed, using the whole video"],
 [/^Merender… \((.*)\)$/,'Rendering… ($1)'],[/^Selesai ✓ (.*) · render (\d+) dtk(.*)$/,function(m,a,b,c){return 'Done ✓ '+a+' · rendered in '+b+' sec'+(c?' · this browser saves WebM (recent Chrome/Safari can do MP4)':'')}],
 [/^Gagal impor: (.*)$/,'Import failed: $1'],[/^([\d.]+) dtk$/,'$1 sec'],[/^([\d.]+) dtk$/,'$1 sec'],[/^Transkrip diimpor ✓ \((.*)\)$/,'Transcript imported ✓ ($1)'],[/^AI gagal: (.*)$/,'AI failed: $1'],[/^Hook AI: (.*)$/,'AI hook: $1'],
 [/^AI memilih: "(.*)" tapi tidak ketemu persis$/,'AI picked "$1" but it wasn\'t found exactly'],[/^Gagal menyimpan: (.*)$/,"Couldn't save: $1"],[/^(\d+)\. (.*)$/,null]
];
var lang='id';try{lang=localStorage.getItem('atf_lang')||'id'}catch(e){}
if(lang!=='en')lang='id';
var orig=new WeakMap(),attrOrig=new WeakMap(),ATTRS=['placeholder','title','aria-label','alt'];
function tr(s){if(lang!=='en'||s==null)return s;var k=String(s).replace(/\s+/g,' ').trim();if(!k)return s;
  if(Object.prototype.hasOwnProperty.call(EN,k))return String(s).replace(k,EN[k]);
  for(var i=0;i<PAT.length;i++){var p=PAT[i];if(p[1]&&p[0].test(k))return k.replace(p[0],p[1])}return s}
function skip(el){return !el||/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/.test(el.tagName)||el.closest('[data-no-i18n]')||el.isContentEditable}
function doText(n){var p=n.parentElement;if(skip(p))return;var cur=n.nodeValue;
  if(!orig.has(n))orig.set(n,cur);else if(lang==='en'&&cur!==tr(orig.get(n))&&cur!==orig.get(n))orig.set(n,cur);
  var base=orig.get(n),out=lang==='en'?tr(base):base;if(out!==cur)n.nodeValue=out}
function doAttrs(el){if(skip(el))return;var m=attrOrig.get(el);if(!m){m={};attrOrig.set(el,m)}
  ATTRS.forEach(function(a){if(!el.hasAttribute(a))return;var v=el.getAttribute(a);if(!(a in m)||(v!==m[a]&&v!==tr(m[a])))m[a]=v;var o=lang==='en'?tr(m[a]):m[a];if(o!==v)el.setAttribute(a,o)})}
function walk(root){if(!root)return;if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())doText(n);
  [root].concat([].slice.call(root.querySelectorAll('[placeholder],[title],[aria-label],img[alt]'))).forEach(function(el){if(el.nodeType===1&&ATTRS.some(function(a){return el.hasAttribute(a)}))doAttrs(el)})}
var meta={};
function apply(){document.documentElement.lang=lang;
  if(!meta.title){meta.title=document.title;var d=document.querySelector('meta[name=description]');meta.desc=d&&d.content}
  document.title=lang==='en'?tr(meta.title):meta.title;var d2=document.querySelector('meta[name=description]');if(d2&&meta.desc)d2.content=lang==='en'?tr(meta.desc):meta.desc;
  busy=true;walk(document.body);busy=false;
  document.dispatchEvent(new CustomEvent('atf:lang',{detail:lang}))}
var busy=false;
var mo=new MutationObserver(function(list){if(busy)return;busy=true;list.forEach(function(m){if(m.type==='characterData')doText(m.target);else m.addedNodes.forEach(walk)});busy=false});
function setLang(l){lang=l==='en'?'en':'id';try{localStorage.setItem('atf_lang',lang)}catch(e){}apply()}
window.ATF_T=tr;window.ATF_LANG=function(){return lang};window.ATF_SETLANG=setLang;
document.documentElement.lang=lang;
function init(){apply();mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  document.querySelectorAll('[data-lang-toggle]').forEach(function(b){b.addEventListener('click',function(){setLang(lang==='en'?'id':'en')})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
