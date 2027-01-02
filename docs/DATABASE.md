# Database

PostgreSQL dengan Drizzle. Skema: `src/db/schema.ts`. Lokal memakai PGlite (`npm run db:dev`, port 5433).

## Relasi

```mermaid
erDiagram
  user ||--o{ session : has
  user ||--o{ account : has
  user ||--o| user_settings : has
  user ||--o{ level_progress : has
  user ||--o{ round : plays
  round ||--o{ round_question : contains
  round_question ||--o{ question_retry : retried
  user ||--o{ backlog_item : keeps
  user ||--o{ leetcode_done : marks
  user ||--o{ content_report : sends
```

## Tabel

| Tabel | Isi |
|---|---|
| `user`, `session`, `account`, `verification`, `rate_limit` | Dipakai Better Auth |
| `user_settings` | Ada di skema, belum dipakai kode aplikasi |
| `level_progress` | Status per level |
| `round` | Mode (`continue`, `random`, `interview`), level, skor, menit, catatan, waktu kirim |
| `round_question` | Salinan soal, jawaban, hasil, revisi draf |
| `question_retry` | Percobaan ulang |
| `backlog_item` | Topik dan prioritas; jadwal review dihitung, tidak disimpan |
| `leetcode_done` | Soal LeetCode yang ditandai selesai |
| `content_report` | Laporan soal, satu per pengguna, soal, dan versi |

Menghapus baris `user` menghapus semua data miliknya (cascade).

## Index

- `round_open_idx`: unik, paling banyak satu putaran terbuka per pengguna, mode, dan level.
- `round_user_id_idx`, `question_retry_question_idx`, dan index `user_id` pada tabel autentikasi.

## Migrasi

File SQL ada di `drizzle/` (`0000` sampai `0007`).

1. Ubah `src/db/schema.ts`.
2. `npm run db:generate`
3. `npm run db:migrate` dengan `DATABASE_URL` di-set.

Di container, `ops/migrate.ts` berjalan sebelum server mulai. Tidak ada migrasi turun.
