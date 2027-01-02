# Pengujian

## Tes otomatis

```sh
npm run typecheck
npm test
npm run build
```

`npm run lint` sama dengan `typecheck`. Tes memakai Vitest dengan timeout 30 detik; tes database memakai PGlite di memori.

Toolchain untuk perbandingan engine:

| Bahasa | Versi minimum | Dicari lewat |
|---|---|---|
| Node.js | 26 | PATH |
| Python | 3.12 | `PYTHON`, atau `python3` (`python` di Windows) |
| Java | JDK 25 | `JAVA`, `JAVA_HOME_25_X64`, `JAVA_HOME_25_ARM64`, `JAVA_HOME`, PATH |
| Go | 1.26 | `GO`, atau `go` |

## Yang dicakup

- Engine: kecocokan output, isi trace, dan batas keamanan per bahasa (`tests/engine`, `tests/corpus`).
- Konten: setiap soal diterima kuncinya dan setiap bahasa lengkap.
- Penilaian, putaran, backup, backlog, random, laporan, dan rate limit.
- Kunci pesan `id` dan `en` sama.

## CI

`.github/workflows/ci.yaml` memakai workflow bersama [platform-workflows](https://github.com/Rizz404/platform-workflows): job Node.js, pemindaian sumber, build dan smoke test image dengan `compose.ci-smoke.yaml`, lalu gate `Build and Test`. Isi job bersama ada di repository itu.

## Yang belum diuji

- Tidak ada tes komponen UI atau end-to-end di repository.
- Performa dan aksesibilitas belum punya tes otomatis.
- Program di luar corpus dan konten bisa berperilaku berbeda dari bahasa aslinya.
