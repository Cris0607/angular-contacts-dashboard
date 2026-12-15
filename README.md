# Angular Contacts Dashboard

A single-page contact table that loads sample names and email addresses from JSONPlaceholder. The table separates REST access, list state, and row rendering so the same row component can render each contact.

**Stack** · Angular 22.1 · TypeScript 6 · RxJS 7.8 · Bootstrap 5.3 · Vitest

## Project status

This guide covers `feature/contacts-api` at `c495827` and its documentation branch. `main` has the Angular and Bootstrap dashboard with static contacts. The feature branch adds live REST loading and integrates the list into the root template.

## How it works

- [`src/app/services/contacts.ts`](src/app/services/contacts.ts) injects Angular `HttpClient` and returns an RxJS observable for [JSONPlaceholder's users endpoint](https://jsonplaceholder.typicode.com/users).
- [`src/app/components/contact-list/`](src/app/components/contact-list) subscribes, renders a loading row, and passes each result to the reusable row component.
- [`src/app/components/contact-row/`](src/app/components/contact-row) renders the ID, name, and email.
- The dashboard is embedded in the root view. The implementation has no contact detail route.

If the request fails, the loading row disappears and the table remains empty. A visible failure message and retry action are follow-up work.

## Run locally

Use Node.js 24.15+ in the 24.x line and npm. The repo declares npm 11.13.0. The endpoint is defined in the service and requires internet access.

```sh
git clone --branch feature/contacts-api https://github.com/Cris0607/angular-contacts-dashboard.git
cd angular-contacts-dashboard
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200).

| Command | Purpose |
| --- | --- |
| `npm start` | Run the Angular development server |
| `npm run build` | Compile the application |
| `npm run watch` | Watch and rebuild with development settings |
| `npm test -- --watch=false` | Run the configured Angular/Vitest suite once |

The current suite passes four tests and fails one. The ContactRow spec renders the component without supplying its required contact input (NG0950). A follow-up integration test should mock the HTTP response and verify success, loading, and failure. For a manual check, confirm the loading row and populated table and repeat with network access disabled to observe the current empty-table behavior.

## Contributions

Cristhian built the Angular and Bootstrap dashboard (`a6b50ff`), the REST service (`f0d554f`), and the loading state and root integration (`bd1e746`, `c495827`).

**Author** · [Cristhian Guamán](https://github.com/Cris0607)
