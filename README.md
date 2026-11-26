# 🎶 Dot Matrix Lyric Display — About You (The 1975)

Animasi tipografi lirik lagu *"About You"* karya The 1975. Dibuat menggunakan HTML, CSS, dan JavaScript tanpa library eksternal.

## 📁 Struktur File

```text
About You - The 1975/
├── index.html    # Struktur HTML utama & pemanggilan font eksternal
├── style.css     # Styling tampilan, efek dot matrix, CRT scanline, dan animasi
├── script.js     # Logika pemrosesan lirik, timing delay, dan parser tag warna
└── README.md     # Dokumentasi
```

---

## 🚀 Cara Menjalankan

1. Buka folder.
2. Klik dua kali pada file [index.html] atau klik kanan lalu pilih **Open with Browser** (Chrome, Firefox, Edge, dll).
3. Animasi lirik akan otomatis mulai berjalan setelah jeda 1,5 detik.

*(Opsional: Anda juga dapat menggunakan ekstensi **Live Server** di VS Code untuk pengalaman pratinjau langsung).*

---

## 🛠️ Panduan Kustomisasi

### 1. Menyesuaikan Lirik & Durasi Timing (`script.js`)
Array `lyrics` pada [script.js] dapat diubah sesuai bait lagu yang diinginkan:

```javascript
const lyrics = [
    { 
        text: "I Know A [cyan]Place[/cyan]", 
        delays: [4000, 300, 300, 300], // Delay kemunculan tiap kata (milidetik)
        endPause: 2500,                 // Jeda setelah seluruh baris selesai tampil
        nextPause: 1150                 // Jeda sebelum baris berikutnya dimulai
    },
];
```

- **`text`**: Kalimat lirik. Sisipkan tag warna seperti `[pink]Kata[/pink]` untuk memberi aksen warna.
- **`delays`**: Array angka milidetik untuk jeda tiap kata.
- **`endPause`**: Durasi baris bertahan di layar sebelum menghilang.
- **`nextPause`**: Durasi layar kosong sebelum masuk ke baris selanjutnya.

### 2. Mengubah / Menambah Pilihan Warna
Daftar tag warna dikonfigurasi melalui CSS di [style.css]:

| Tag Syntax | Nama Class | Warna Utama |
| :--- | :--- | :--- |
| *(Tanpa tag)* | `.word` | Putih (`#ffffff`) |
| `[pink]teks[/pink]` | `.highlight-pink` | Neon Pink (`#ff5e97`) |
| `[cyan]teks[/cyan]` | `.highlight-cyan` | Cyber Cyan (`#00f0ff`) |
| `[gold]teks[/gold]` | `.highlight-gold` | Warm Gold (`#ffb703`) |
| `[purple]teks[/purple]` | `.highlight-purple` | Neon Purple (`#d084fc`) |

Untuk menambahkan warna baru, tambahkan class baru di [style.css]:
```css
.word.highlight-green {
    background-image: radial-gradient(circle, #00ff88 1.5px, transparent 2px);
    filter: drop-shadow(0 0 5px rgba(0, 255, 136, 0.85));
}
```
Lalu gunakan `[green]teks[/green]` pada teks lirik di `script.js`.

### 3. Mengatur Ukuran Huruf & Tampilan
Pada bagian `:root` di [style.css], Anda dapat menyesuaikan ukuran dasar huruf:

```css
:root {
    --lyric-font-size: 5vw; /* Ubah sesuai preferensi tampilan */
}
```

### 4. Mengubah Judul & Kredit
Informasi pada bagian bawah layar dapat diubah langsung di [index.html]:

```html
<div class="footer-info">
    <p class="song-title">About You - The 1975</p>
    <p class="user-credit">@_jvst.k</p>
</div>
```

---

## 🧰 Teknologi

- **HTML5**: Semantik dasar halaman web.
- **CSS3**: Layout Flexbox, Custom Properties (CSS variables), `radial-gradient`, `background-clip: text`, dan Pseudo-elements (`::before`, `::after`) untuk efek CRT.
- **JavaScript (ES6+)**: Pemrosesan string RegEx (parser tag), timing berbasis async/`setTimeout`, manipulasi DOM dinamis.
- **Google Fonts**: Font [*Press Start 2P*](https://fonts.google.com/specimen/Press+Start+2P) bernuansa 8-bit retro arcade.

---

## 👤 Kredit

- Lagu: **About You** oleh **The 1975**
- Konsep & Tampilan: [@_jvst.k]

