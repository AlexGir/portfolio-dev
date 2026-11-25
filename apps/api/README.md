# @devfolio/api

Express API for the developer portfolio: a health probe and the contact form.

No database, no authentication, no GraphQL. The portfolio stores nothing, so the
only thing that leaves the browser is a contact message, relayed to Resend.
See [`docs/architecture.md`](../../docs/architecture.md) for what was removed
from `portfolio-platform` and why.

## Layout

```
src/
  app.ts              createApp(deps): Express app, no listen (testable)
  index.ts            wires real deps + listen + graceful shutdown
  config/env.ts       Zod-validated environment
  lib/                logger (pino), HttpError helpers
  middleware/         error handler, not-found
  modules/
    health/           GET /health  (always 200: nothing to probe behind it)
    contact/          POST /contact (validation, honeypot, Resend transport)
  test/               app factory with a fake config and injectable mailer
```

## Routes

| Route           | Comportement                                                                        |
| --------------- | ----------------------------------------------------------------------------------- |
| `GET /health`   | 200 avec service, version, uptime, timestamp. Payload validé par le schéma partagé. |
| `POST /contact` | 202 si le message part, 400 si invalide, 503 si Resend n'est pas configuré.         |

`POST /contact` is rate-limited to 5 requests per hour per IP. A bot that fills
the honeypot field gets exactly the same 202 as a human, and nothing is sent:
telling it that it was detected only helps it adapt.

## Environment

Validated by Zod at startup; the process refuses to boot on a missing or
malformed required variable, listing every problem at once.

| Variable             | Requis | Rôle                                         |
| -------------------- | ------ | -------------------------------------------- |
| `WEB_ORIGIN`         | oui    | Origine autorisée par CORS                   |
| `API_PORT`           | non    | Défaut 4000                                  |
| `NODE_ENV`           | non    | Défaut `development`                         |
| `RESEND_API_KEY`     | non    | Sans elle, `POST /contact` répond 503        |
| `CONTACT_FROM_EMAIL` | non    | Doit être sur un domaine vérifié dans Resend |
| `CONTACT_TO_EMAIL`   | non    | Destinataire des messages                    |

The three contact variables are optional on purpose: making them required would
take the whole service down on a deploy that happens before the Resend account
exists, for a secondary feature. The web form then falls back to a `mailto`
link.

## Local development

```bash
pnpm --filter @devfolio/api dev     # http://localhost:4000
pnpm --filter @devfolio/api test
```

Nothing to start first: there is no datastore.

## Tests

All unit and integration, no external service. The integration specs build the
real Express app through `src/test/app.ts` and drive it with `supertest`, with
an injectable mailer so both the success path and the "not configured" path are
exercised without a network call.
