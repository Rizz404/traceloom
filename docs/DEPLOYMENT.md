# Deployment

## Environment

CI membangun image dari `Dockerfile`. `compose.production.yaml` adalah runtime untuk staging dan production. Server menyimpan salinannya sendiri, jadi perubahan file itu harus diterapkan juga di server.

| Variabel | Kegunaan |
|---|---|
| `APP_IMAGE`, `APP_PORT`, `APP_SUBNET` | Image, port loopback, dan subnet jaringan |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Database |
| `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET` | Wajib untuk autentikasi |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Login GitHub |
| `ADMIN_GITHUB_ID` | Opsional, akses `/admin` |

CI memakai variable `DOCKERHUB_USERNAME` serta secret `DOCKERHUB_TOKEN`, `CD_SSH_KEY`, `CD_KNOWN_HOSTS`, dan `CD_APP_PRIVATE_KEY`.

## Prasyarat

Host dengan Docker dan reverse proxy HTTPS yang meneruskan ke port loopback aplikasi.

## Langkah rilis

1. Merge ke `main`.
2. CI menguji, membangun, dan mempublikasikan image.
3. Job `Delivery` merilis dengan kebijakan `automatic`: staging, lalu production.

`Deploy production` (`deploy-production.yaml`) tersedia untuk promosi manual dari staging. `sync-deployment-record.yaml` menyinkronkan catatan deployment.

Container menjalankan migrasi saat start. Menurut catatan lama, rilis dengan migrasi tidak bisa dipromosikan otomatis karena skema staging dan production berbeda, sehingga perlu rilis terencana. Aturan ini berada di workflow bersama dan tidak bisa diperiksa dari repository ini.

Repository ini tidak mendokumentasikan jalur rilis cepat.

## Verifikasi

`GET /api/health` harus menjawab `200`.

## Rollback

Jalankan workflow `Rollback production`. Rollback image tidak mengembalikan skema; bila rilis membawa migrasi, siapkan pemulihan database lebih dulu ([OPERATIONS.md](OPERATIONS.md)).
