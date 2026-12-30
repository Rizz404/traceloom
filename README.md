# TraceLoom

Learn data structures and algorithms with TypeScript by predicting what code does. TraceLoom runs the code of each question in its own engine, grades your answer against the real execution, and lets you replay the program line by line.

Lessons and questions are in Indonesian and English. The product specification is in [docs/PRD.md](docs/PRD.md) (Indonesian).

## Run it locally

You need Node.js 26. No Docker or PostgreSQL is required.

1. `npm ci`
2. Copy `.env.example` to `.env.local` and fill it in. Signing in needs a [GitHub OAuth app](https://github.com/settings/developers) with the callback `http://localhost:3000/api/auth/callback/github`.
3. `npm run db:dev` starts a local database. Keep it running.
4. `npm run db:migrate`, with `DATABASE_URL` set in your shell.
5. `npm run dev`

Checks: `npm run build`, `npm run typecheck` and `npm test`.

## Run it on a server

Docker Compose starts the app, PostgreSQL and a daily backup. The app listens on `127.0.0.1` only, so put your own HTTPS reverse proxy in front of it.

Create a `.env` file with `POSTGRES_PASSWORD` (letters and digits only), `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`. `APP_PORT` and `BACKUP_DIR` are optional. Then:

```sh
docker compose build app
docker compose run --rm migrate
docker compose up --detach --wait
```

Database migrations never run by themselves. Make a backup before you run them on existing data.

### Backups

Dumps are kept for 14 days in `./backups`, or in `BACKUP_DIR`. They stay on the same machine, so copy them somewhere else too.

```sh
# Back up now
docker compose run --rm --entrypoint sh backup /ops/backup.sh
# Restore into a new, empty database called "restored"
docker compose run --rm --entrypoint sh backup /ops/restore.sh /backups/<file>.dump restored
```

## Content

- `src/content/roadmap.ts` lists phases, topics and levels.
- `src/content/lessons` and `src/content/questions` hold one file per level.
- Tests run every question through the engine and Node.js, so a wrong key fails the build.

Raise a question's `version` when you change it. History keeps the version that was answered.

## License

The code is under the [MIT License](LICENSE). Lessons and questions are copyrighted.
