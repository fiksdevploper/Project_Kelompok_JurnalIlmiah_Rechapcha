# Google reCAPTCHA v2 – Admin Login

Implementasi **Google reCAPTCHA v2 Checkbox** sebagai lapisan perlindungan tambahan pada halaman login administrator.

## 1. Overview

Proyek ini menggunakan Google reCAPTCHA v2 dengan tipe **I'm not a robot Checkbox** untuk membantu mengurangi aktivitas otomatis (bot) pada halaman login admin.

Pengguna harus menyelesaikan verifikasi CAPTCHA sebelum permintaan login diproses oleh backend.

## 2. Technology

- Google reCAPTCHA v2
- Frontend Integration
- Backend Token Verification
- Environment Variables (`.env`)

## 3. Configuration

### Registered Site

| Configuration | Value |
|---|---|
| Label | Prototype Login Admin |
| reCAPTCHA Type | Challenge (v2) |
| Challenge Type | I'm not a robot Checkbox |
| Development Domain | `localhost` |
| Development IP | `127.0.0.1` |

### API Credentials

Google reCAPTCHA menyediakan dua credentials:

| Credential | Usage | Visibility |
|---|---|---|
| Site Key | Integrasi pada frontend | Public |
| Secret Key | Verifikasi token pada backend | Private |

**Penting:** Jangan pernah membagikan atau mengunggah Secret Key ke repository GitHub.

## 4. Environment Setup

Buat file `.env` pada root project:

```env
RECAPTCHA_SITE_KEY=your_site_key
RECAPTCHA_SECRET_KEY=your_secret_key
```

Ganti nilai tersebut menggunakan credentials dari Google reCAPTCHA.

Untuk anggota kelompok, mintalah credentials melalui jalur komunikasi yang aman. Jangan memasukkan Secret Key ke dalam README atau repository.

## 5. Git Configuration

Pastikan file `.env` masuk ke `.gitignore`:

```gitignore
.env
.env.*
!.env.example
```

Sediakan `.env.example` sebagai template konfigurasi:

```env
RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=
```

## 6. Verification Flow

Proses verifikasi CAPTCHA berjalan dengan alur berikut:

1. Pengguna membuka halaman login admin.
2. Frontend menampilkan reCAPTCHA Checkbox.
3. Pengguna menyelesaikan verifikasi CAPTCHA.
4. Frontend memperoleh CAPTCHA response token.
5. Token dikirim bersama permintaan login ke backend.
6. Backend mengirim token dan Secret Key ke Google untuk diverifikasi.
7. Jika valid, backend melanjutkan proses autentikasi.
8. Jika tidak valid, permintaan login ditolak.

**Catatan:** Verifikasi token wajib dilakukan di backend, bukan hanya melalui frontend.

## 7. Domain Deployment

Domain yang didaftarkan saat development:

- `localhost`
- `127.0.0.1`

Ketika aplikasi di-deploy ke server atau hosting, tambahkan hostname production ke konfigurasi domain Google reCAPTCHA.

Contoh:

```text
example.com
```

## 8. Google reCAPTCHA Dashboard

Pengelolaan site dan credentials dapat dilakukan melalui:

[Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin/)

Dokumentasi resmi:

[Google reCAPTCHA Documentation](https://developers.google.com/recaptcha/docs/display)

## 9. Security Notes

- Jangan commit file `.env`.
- Jangan expose Secret Key pada frontend.
- Jangan menyimpan credentials di source code.
- Backend harus memverifikasi token ke Google.
- Tangani token yang invalid, expired, atau gagal diverifikasi.
- Gunakan HTTPS ketika aplikasi sudah memasuki tahap production.

---

**Project:** Prototype Login Admin  
**Integration:** Google reCAPTCHA v2 Checkbox  
**Purpose:** Additional protection against automated login attempts.
