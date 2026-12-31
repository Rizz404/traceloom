# TraceLoom

Learn data structures and algorithms with TypeScript, Python, Java or Go by predicting what code does. TraceLoom runs the code of each question in its own engine, grades your answer against the real execution, and lets you replay the program line by line.

Lessons and questions are in Indonesian and English. The product specification is in [docs/PRD.md](docs/PRD.md) (Indonesian).

## Run it locally

You need Node.js 26. No Docker or PostgreSQL is required.

1. `npm ci`
2. Copy `.env.example` to `.env.local` and fill it in. Signing in needs a [GitHub OAuth app](https://github.com/settings/developers) with the callback `http://localhost:3000/api/auth/callback/github`.
3. `npm run db:dev` starts a local database. Keep it running.
4. `npm run db:migrate`, with `DATABASE_URL` set in your shell.
5. `npm run dev`

Checks: `npm run build`, `npm run typecheck` and `npm test`. The tests compare the Python engine with a real Python 3.12 or later, so they need `python3` (`python` on Windows) on the PATH, or its path in `PYTHON`. They compare the Java engine with a real JDK 25 or later, found through `JAVA` (the path of `java`), `JAVA_HOME_25_X64`, `JAVA_HOME_25_ARM64`, `JAVA_HOME` or the PATH.

The Go engine is compared with a real Go 1.26 or later in the same way, so the tests also need `go` on the PATH, or its path in `GO`.

## Deployment

CI uses the shared pipeline in [platform-workflows](https://github.com/Rizz404/platform-workflows): it type checks, tests, scans, builds the image and starts it with an empty database. Merges to `main` publish the image to Docker Hub, release it to staging and then to production.

`compose.production.yaml` is the runtime for staging and production. The server keeps its own copy, so changes to this file have to be applied there too. PostgreSQL is backed up before every release and every night by the deployment runtime.

The container applies new database migrations when it starts. A release with a migration cannot be promoted automatically, because staging and production then have different schemas. It needs a planned release by the operator.

## Content

- `src/content/roadmap.ts` lists phases, topics and levels.
- `src/content/lessons` and `src/content/questions` hold one file per level, for TypeScript.
- `src/content/python`, `src/content/java` and `src/content/go` hold one file per level with its lesson and questions. A language is offered when it is listed in `src/content/languages.ts`.
- Tests run every question through the engine and the real language, so a wrong key fails the build.

Code is TypeScript unless the `task` of a question has `language: "python"` or `language: "java"`. That covers everything in the question: the shown code, the starter, the solution and the calls and expected values of tests.

Raise a question's `version` when you change it. History keeps the version that was answered.

## License

The code is under the [MIT License](LICENSE). Lessons and questions are copyrighted.
