# Neutral

AI temen ngobrol yang bisa ngomong, liat, denger, nyari di web, dan bikin web.

- **Web:** https://yblig.github.io/neutral/ (40 fitur jalan langsung di browser, ketik `/fitur` atau `/features`)
- **Versi lengkap:** buka `Neutral.ipynb` di Colab dengan GPU T4, terus Run all
- **Tampilan:** `otak/ui.html`, lalu `python bangun.py`
- **Otak:** `otak/neutral_otak.py`, data latihannya `otak/neutral-data.jsonl`

Model yang dipake: Qwen3 4B dan Qwen3 VL 4B (Apache 2.0), Whisper large v3 turbo (MIT), VoxCPM2 (Apache 2.0), dan OmniVoice. Bobot OmniVoice CC BY-NC, jadi **gak boleh buat komersial**. Kalo mau jualan, ganti dulu bagian `lidah()`.
Efek suara dari earshot. Tiru suara cuma buat suara sendiri atau yang orangnya udah ngizinin.
