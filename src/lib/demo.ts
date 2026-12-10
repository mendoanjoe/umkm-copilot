/**
 * Demo mode: hand-written OpenUI Lang answers for the example prompts, used only when no
 * model key is configured. The browser renders them with the same OpenUI renderer as live
 * model answers, so the page stays interactive (checklists, sliders, calculators).
 */

const INSTAGRAM = String.raw`root = Col([title, intro, facts, Title("Rencana 4 minggu", "lg"), weeks, Title("Checklist minggu ini", "lg"), checklistCard, Title("Anggaran promosi", "lg"), budgetCard, next])
$done = []
$budget = 500000
title = Title("Naikin penjualan kopi lewat Instagram", "xl")
intro = Text("Fokus ke **konten rutin**, **Reels pendek** dan **promo yang gampang diukur**. Asumsi: kedai kopi kecil, 1 orang pegang Instagram sekitar 1 jam sehari.")
facts = Row([Badge("4 minggu", "info", "calendar"), Badge("3–4 post per minggu", "purple", "camera"), Badge("Target +20% order via DM", "success", "trending-up")], 2, null, null, true)
plan = [{week: 1, icon: "user-round-check", title: "Rapikan profil", text: "Bio jelas (menu andalan, jam buka, lokasi), link WhatsApp order, 3 highlight: Menu, Promo, Testimoni.", kpi: "Klik link bio"}, {week: 2, icon: "clapperboard", title: "Reels proses seduh", text: "3 Reels 15 detik: latte art, biji kopi, barista nyapa pelanggan. Pakai audio yang lagi tren.", kpi: "Views & follower baru"}, {week: 3, icon: "gift", title: "Promo khusus follower", text: "Tunjukkan story = gratis upsize. Pasang di story 3 hari berturut-turut, ingatkan di kasir.", kpi: "Jumlah klaim promo"}, {week: 4, icon: "messages-square", title: "Ajak pelanggan posting", text: "Repost foto pelanggan, minta tag akun kamu, kasih stempel kartu loyalti tiap tag.", kpi: "Jumlah tag & DM order"}]
weeks = Grid(@Each(plan, "w", Card([Col([Row([Badge("Minggu " + w.week, "info"), Spacer(), Icon(w.icon, "sm", "muted")]), Title(w.title, "md")], 2), Text(w.text, "sm"), Row([Caption("Yang diukur"), Spacer(), Text(w.kpi, "sm", null, "medium")])])), 2, 240, 3)
tasks = ["Update bio + link WhatsApp order", "Foto 10 menu pakai cahaya jendela", "Rekam 3 Reels proses seduh (15 detik)", "Balas semua DM & komentar kurang dari 1 jam", "Siapkan promo upsize khusus follower"]
checklist = Col(@Each(tasks, "t", Pressable([Row([Icon(@Includes($done, t) ? "check-circle" : "circle", "sm", @Includes($done, t) ? "success" : "muted"), Text(t, "sm", null, null, false, @Includes($done, t))], 2)], @Set($done, @Toggle($done, t)), @Includes($done, t), 2)), 1)
progress = Row([Caption(@Count($done) + " dari " + @Count(tasks) + " selesai"), Spacer(), Badge(@Format(@Percent(@Count($done), @Count(tasks)), "percent", 0), @Count($done) == @Count(tasks) ? "success" : "neutral")], 2)
checklistCard = Card([progress, checklist, Celebration(@Count($done) == @Count(tasks))])
alloc = [{pos: "Iklan Instagram (boost Reels terbaik)", share: 0.5}, {pos: "Promo upsize follower", share: 0.3}, {pos: "Hadiah giveaway / kartu loyalti", share: 0.2}]
rows = @Each(alloc, "a", {pos: a.pos, jumlah: @Round($budget * a.share)})
budgetCard = Card([Slider($budget, 100000, 3000000, 50000, "Anggaran per bulan"), Row([Caption("Total"), Spacer(), Title(@Format($budget, "currency", 0, "IDR"), "md")]), Table(["Pos", "Porsi", "Jumlah"], @Each(alloc, "a", [a.pos, @Format(a.share * 100, "percent", 0), @Format(@Round($budget * a.share), "currency", 0, "IDR")])), Chart("donut", rows, "pos", ["jumlah"], "percent")])
next = Row([Button("Bikinin 10 ide caption", @ToAssistant("Bikinin 10 ide caption Instagram buat kedai kopi saya"), "outline", null, "sm", "sparkles"), Button("Hitung harga jual kopi susu", @ToAssistant("Bantu hitung harga jual kopi susu saya"), "outline", null, "sm", "calculator")], 2, null, null, true)`;

const PRICING = String.raw`root = Col([title, intro, Grid([inputs, result], 2, 280, 4), Title("Bandingkan margin", "lg"), compare, Title("Target harian", "lg"), daily, next])
$bahan = 7000
$kemasan = 1500
$overhead = 1500
$margin = 40
$cups = 50
title = Title("Hitung harga jual kopi susu", "xl")
intro = Text("Isi biaya per cup, geser margin, harga jual langsung dihitung dan dibulatkan ke Rp500 terdekat. Angka awal = contoh kopi susu gula aren.")
hpp = @Default($bahan, 0) + @Default($kemasan, 0) + @Default($overhead, 0)
harga = @Round(hpp / (1 - $margin / 100) / 500) * 500
untung = harga - hpp
inputs = Card([Title("Biaya per cup", "md"), Input($bahan, "Bahan baku (kopi, susu, gula aren)", "number"), Input($kemasan, "Kemasan (cup, tutup, sedotan)", "number"), Input($overhead, "Overhead (gas, listrik, air)", "number"), Slider($margin, 10, 70, 5, "Margin keuntungan", "%")])
result = Card([Caption("Harga jual disarankan"), Title(@Format(harga, "currency", 0, "IDR"), "2xl", "success"), Row([Caption("HPP per cup"), Spacer(), Text(@Format(hpp, "currency", 0, "IDR"), "sm", null, "medium")]), Row([Caption("Untung per cup"), Spacer(), Text(@Format(untung, "currency", 0, "IDR"), "sm", null, "medium")]), Row([Badge("GoFood/GrabFood: naikkan ~20% untuk komisi", "warning", "bike")], 1, null, null, true)], "soft")
compare = Table(["Margin", "Harga jual", "Untung per cup"], @Each([30, 40, 50, 60], "m", [m + "%", @Format(@Round(hpp / (1 - m / 100) / 500) * 500, "currency", 0, "IDR"), @Format(@Round(hpp / (1 - m / 100) / 500) * 500 - hpp, "currency", 0, "IDR")]))
daily = Card([Slider($cups, 10, 300, 10, "Cup terjual per hari"), Row([Caption("Omzet per hari"), Spacer(), Text(@Format(harga * $cups, "currency", 0, "IDR"), "sm", null, "medium")]), Row([Caption("Untung kotor per bulan (26 hari)"), Spacer(), Title(@Format(untung * $cups * 26, "currency", 0, "IDR"), "md", "success")])])
next = Row([Button("Ide promo tanpa banting harga", @ToAssistant("Kasih ide promo kopi tanpa banting harga"), "outline", null, "sm", "tag"), Button("Cara catat keuangan harian", @ToAssistant("Gimana cara mulai catat keuangan warung saya?"), "outline", null, "sm", "notebook-pen")], 2, null, null, true)`;

const BOOKKEEPING = String.raw`root = Col([title, intro, tool, Title("Mulai dalam 4 langkah", "lg"), steps, Title("Contoh catatan 1 minggu", "lg"), weekCard, next])
$cara = "Buku tulis"
$step = 0
title = Title("Mulai catat keuangan warung", "xl")
intro = Text("Kuncinya: **pisahkan uang usaha dan uang pribadi**, lalu catat setiap hari sebelum tutup. Pilih alat yang paling gampang buat kamu.")
tools = [{nama: "Buku tulis", ket: "Paling gampang, cukup 5 menit sebelum tutup.", plus: "Gratis", minus: "Hitung manual"}, {nama: "Google Sheets", ket: "Rumus otomatis, bisa dibuka di HP.", plus: "Grafik otomatis", minus: "Perlu internet"}, {nama: "Aplikasi kasir", ket: "Catat sambil jualan, stok ikut tercatat.", plus: "Laporan instan", minus: "Ada biaya bulanan"}]
pilih = @Find(tools, "nama", $cara)
tool = Card([SegmentedControl($cara, ["Buku tulis", "Google Sheets", "Aplikasi kasir"], true), Text(pilih.ket, "sm"), Row([Badge(pilih.plus, "success", "thumbs-up"), Badge(pilih.minus, "warning", "alert-triangle")], 2, null, null, true)])
langkah = [{t: "Pisahkan dompet", d: "Buka rekening atau dompet khusus usaha. Gaji dirimu sendiri tiap minggu, jangan ambil dari laci kasir."}, {t: "Catat 3 kolom", d: "Tanggal, Masuk (penjualan), Keluar (belanja bahan, gas, gaji). Simpan semua nota di satu amplop."}, {t: "Tutup buku harian", d: "Sebelum tutup, hitung uang di laci dan cocokkan dengan catatan. Selisih ditulis, jangan dibiarkan."}, {t: "Evaluasi mingguan", d: "Tiap Minggu malam: total masuk − total keluar = laba. Lihat hari paling ramai dan menu paling laku."}]
steps = Card([Row([Badge("Langkah " + ($step + 1) + " dari 4", "info"), Spacer(), Caption(@Format(@Percent($step + 1, 4), "percent", 0) + " selesai")], 2), Title(langkah[$step].t, "md"), Text(langkah[$step].d, "sm"), Row([Button("Kembali", @Set($step, @Clamp($step - 1, 0, 3)), "outline", null, "sm", "arrow-left", $step == 0), Spacer(), Button("Lanjut", @Set($step, @Clamp($step + 1, 0, 3)), "solid", null, "sm", "arrow-right", $step == 3)], 2)])
minggu = [{hari: "Sen", masuk: 850000, keluar: 520000}, {hari: "Sel", masuk: 790000, keluar: 410000}, {hari: "Rab", masuk: 920000, keluar: 600000}, {hari: "Kam", masuk: 880000, keluar: 450000}, {hari: "Jum", masuk: 1150000, keluar: 700000}, {hari: "Sab", masuk: 1420000, keluar: 820000}, {hari: "Min", masuk: 1300000, keluar: 640000}]
laba = @Sum(minggu.masuk) - @Sum(minggu.keluar)
weekCard = Card([Chart("bar", minggu, "hari", ["masuk", "keluar"]), Row([Badge("Masuk " + @Format(@Sum(minggu.masuk), "currency", 0, "IDR"), "info"), Badge("Keluar " + @Format(@Sum(minggu.keluar), "currency", 0, "IDR"), "warning"), Badge("Laba " + @Format(laba, "currency", 0, "IDR"), "success")], 2, null, null, true), Caption("Angka contoh. Sabtu–Minggu paling ramai: stok bahan lebih banyak di akhir pekan.")])
next = Row([Button("Buatkan template Google Sheets", @ToAssistant("Buatkan template Google Sheets untuk catat keuangan warung"), "outline", null, "sm", "sheet"), Button("Cara hitung harga jual", @ToAssistant("Bantu hitung harga jual kopi susu saya"), "outline", null, "sm", "calculator")], 2, null, null, true)`;

const FALLBACK = String.raw`root = Col([title, intro, Grid(cards, 3, 200, 3), note])
title = Title("Mode demo UMKM Copilot", "xl")
intro = Text("Server ini belum disambungkan ke model AI, jadi jawaban live belum aktif. Coba salah satu contoh di bawah: semuanya digambar oleh OpenUI dan bisa diklik.")
ex = [{icon: "instagram", t: "Naikin penjualan di Instagram", q: "Gimana cara naikin penjualan kopi saya di Instagram?"}, {icon: "calculator", t: "Hitung harga jual", q: "Bantu hitung harga jual kopi susu saya"}, {icon: "notebook-pen", t: "Catat keuangan harian", q: "Gimana cara mulai catat keuangan warung saya?"}]
cards = @Each(ex, "e", Card([Icon(e.icon, "md", "info"), Title(e.t, "md"), Button("Coba", @ToAssistant(e.q), "outline", null, "sm", "arrow-right")]))
note = Caption("Pemilik server: isi THESYS_API_KEY atau LLM_API_KEY di environment untuk jawaban AI live.")`;

export function demoAnswer(question: string): string {
  const q = question.toLowerCase();
  if (/(instagram|\big\b|reels|sosmed|media sosial|social media|tiktok|followers?|konten|caption)/.test(q)) {
    return INSTAGRAM;
  }
  if (/(harga|hpp|margin|price|pricing|modal|untung|profit)/.test(q)) return PRICING;
  if (/(keuangan|catat|pembukuan|kas|cash|bookkeeping|laba|uang)/.test(q)) return BOOKKEEPING;
  return FALLBACK;
}
