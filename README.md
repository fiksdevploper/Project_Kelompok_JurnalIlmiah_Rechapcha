# Prototype Login Admin dengan reCAPTCHA

## Menjalankan
Jalankan lewat server lokal (reCAPTCHA tidak jalan lewat file://):

Isi site key reCAPTCHA v2 Checkbox di config.js, lalu buka auth/auth.html dengan extension Live Server di VS Code.

Akun dummy: admin@prototype.test / Admin123!

## Urutan pengujian
Mulai dari test-results.html, klik "Hapus hasil dan session".

1. TC-11: buka dashboard/dashboard.html langsung.
2. TC-01 s/d TC-05: centang reCAPTCHA, isi sesuai skenario, klik Masuk.
3. TC-06: kredensial benar, reCAPTCHA tidak dicentang.
4. TC-08, TC-07, TC-12: login benar dengan "Ingat saya".
5. TC-10: klik Keluar.
6. TC-09: login benar tanpa "Ingat saya", lalu Keluar.
7. Buka test-results.html, unduh CSV.

Hasil tersimpan per browser. Pakai satu browser untuk satu sesi pengujian.

## Keterbatasan (tulis di jurnal)
- Token reCAPTCHA tidak diverifikasi di server (siteverify), jadi yang diuji hanya alur di sisi klien.
- Kredensial ada di JavaScript dan guard dashboard bisa dilewati lewat DevTools. Bukan untuk produksi.
- Secret key reCAPTCHA tidak boleh ditaruh di frontend. File .env tidak dibaca browser tanpa build tool.
- Ganti test key Google di config.js dengan site key sendiri sebelum pengambilan data.