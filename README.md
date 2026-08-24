# Portofolio Profesional Yonni Andrianto - Vercel Ready

Proyek portofolio web modern, responsif, dan dwibahasa (ID/EN) yang dibuat dengan **React 19 + TypeScript + Vite + Tailwind CSS v4**. Sudah dioptimalkan dan siap di-deploy langsung ke **Vercel**.

---

## 🚀 Cara Deploy ke Vercel (Panduan Lengkap)

### Opsi 1: Deploy Melalui Vercel Dashboard & GitHub (Sangat Disarankan)

1. **Unduh / Push Repository ke GitHub:**
   - Unduh zip project ini atau push kode ke akun GitHub Anda.
2. **Buka Vercel:**
   - Kunjungi [vercel.com](https://vercel.com) dan login/daftar akun.
3. **Import Project:**
   - Klik tombol **"Add New..."** ➔ **"Project"**.
   - Pilih repository GitHub portofolio ini, lalu klik **"Import"**.
4. **Pengaturan Framework & Build:**
   - **Framework Preset:** `Vite` (akan terdeteksi secara otomatis).
   - **Build Command:** `vite build` (atau biarkan default).
   - **Output Directory:** `dist` (atau biarkan default).
5. **Environment Variables (Opsional untuk AI Auto-Translate):**
   - Tambahkan Environment Variable:
     - `GEMINI_API_KEY`: *(Masukkan API Key Google Gemini Anda jika ingin fitur auto-translate aktif di serverless)*
6. **Klik "Deploy":**
   - Vercel akan otomatis melakukan proses build dalam hitungan detik dan memberikan URL live gratis (cth: `https://nama-proyek.vercel.app`).

---

### Opsi 2: Deploy Menggunakan Vercel CLI

1. Buka terminal di direktori proyek ini:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Ikuti instruksi di terminal (pilih default).
3. Untuk deploy ke production:
   ```bash
   vercel --prod
   ```

---

## 📁 Struktur Konfigurasi Vercel

- **`vercel.json`**: Mengatur routing Single Page Application (SPA fallback ke `index.html`) dan routing serverless `/api/*`.
- **`/api/`**:
  - `translate.ts`: Serverless function untuk AI Translator (Gemini API).
  - `polish.ts`: Serverless function untuk pemolesan teks profesional via AI.
  - `health.ts`: Health-check endpoint.
- **`dist/`**: Hasil kompilasi statis HTML, JS, dan CSS Vite yang super cepat dan hemat resource.

---

## 💻 Jalankan di Lokal (Development)

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Build untuk production test
npm run build:vercel
```
