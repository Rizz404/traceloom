# Operasional

## Monitoring

Container aplikasi punya health check ke `/api/health`, yang juga memeriksa database. Tidak ada monitoring atau alert eksternal di repository.

## Log

Log ke stdout/stderr, driver `json-file` dengan rotasi 3 file masing-masing 10 MB. Lihat dengan `docker compose logs`.

## Batas resource

| Service | Memori | CPU |
|---|---|---|
| `app` | 1 GB | 1,5 |
| `db` | 512 MB | 0,5 |

## Backup dan pemulihan

Menurut catatan lama, deployment runtime membackup PostgreSQL sebelum setiap rilis dan setiap malam. Skripnya tidak ada di repository ini, sehingga jadwal, retensi, dan uji pemulihan belum bisa dipastikan dari sini.

Pengguna juga bisa mengekspor progresnya sendiri, tetapi itu bukan pengganti backup database.

## Penanganan gangguan

| Gejala | Periksa |
|---|---|
| `/api/health` menjawab 503 | Service `db` dan `DATABASE_URL` |
| Container terus restart setelah rilis | Log migrasi; server tidak mulai bila migrasi gagal |
| Login gagal | `BETTER_AUTH_URL` dan callback GitHub OAuth app |
| Penilaian gagal atau lambat | Memori container dan log `Grading worker stopped` |
