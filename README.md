# Neutral

AI temen ngobrol berbahasa Indonesia santai.

- **Web:** https://yblig.github.io/neutral/
- **Latih dan coba otak lengkapnya (GPU gratis):** [buka di Colab](https://colab.research.google.com/github/yblig/neutral/blob/main/Neutral.ipynb), terus pilih Run all

| Folder | Isi |
|---|---|
| `otak/neutral_otak.py` | otaknya: search, buka web, peta, baca file, bikin web |
| `otak/ui.html` | tampilan chat, dipake di Colab dan web |
| `otak/neutral-data.jsonl` | data training |
| `aset/otak-web.js` | fitur yang jalan di browser tanpa GPU |

Abis ngubah `otak/ui.html`, jalanin `python bangun.py` buat bikin ulang `index.html`.

Dilatih dari Qwen3 4B (Apache 2.0). Mata: Qwen3-VL 4B. Telinga: Whisper large v3 turbo. Pembuat QR: qrcode-generator (MIT).
