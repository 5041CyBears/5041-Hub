# Training server setup

This Worker saves student progress and module results in a
Cloudflare D1 database. It's set up the same way as the time clock.

**It's already running**, and the site is connected to it. You only need steps 1 to 6 to build it again, for example in a new
Cloudflare account. That takes about 15 minutes. Cloudflare may word some buttons a little differently.

If you change `worker.js` here, the live server doesn't change by itself. Open the Worker in Cloudflare, choose
**Edit code**, paste in the new version and deploy.

## 1. Create the database

1. In the Cloudflare dashboard, open **Storage & databases > D1** and create a
   database named `5041-training`.
2. Open its **Console** tab, paste in all of `schema.sql` and run it.

## 2. Create the Worker

1. Open **Workers & Pages**, create a Worker named `5041-training-api` and deploy the
   starter code.
2. Choose **Edit code**, replace everything with `worker.js`, and deploy.

## 3. Connect the database

In the Worker, open **Bindings**, add a **D1 database** binding, set the variable name to
`DB` (capital letters), and choose `5041-training`.

## 4. Add three secrets

In the Worker, open **Settings > Variables and Secrets**. Add each one with the type **Secret**.

| Name | Value |
| --- | --- |
| `ADMIN_PASSWORD` | A long password for mentors. Don't reuse the time clock or ROAR one. |
| `SESSION_SECRET` | At least 40 random characters from a password manager |
| `CODE_SECRET` | A different 40 or more random characters |

Save `CODE_SECRET` in the team's password manager. If it changes, every student needs a new code.
Deploy again if Cloudflare asks you to.

## 5. Check it

Open `https://5041-training-api.YOUR-SUBDOMAIN.workers.dev/health`. You should see:

```json
{"ok":true,"databaseReady":true,"secretsReady":true}
```

- `databaseReady` is false: run `schema.sql` again in the database's Console.
- `secretsReady` is false: check the spelling of the three names.
- "Server error": check that the binding is named `DB`.

## 6. Connect the site

Put the Worker's address in `site-assets/js/training-config.js`, with no slash at the end.
A **Student login** button then appears on every training page.

## 7. Add students

Open `training-admin.html` on the site, sign in with `ADMIN_PASSWORD`, and add names.
Use a first name and last initial. Print the code cards before you close the window,
because codes can't be shown again. You can make a new one at any time.

## Good to know

- **New modules need nothing here.** The server saves progress for any module by its program and slug. If you change a slug,
  students' saved progress for that module no longer shows.
- **Sign-in works only from `https://5041cybears.github.io`.** If the site ever moves to another address, add it to
  `ALLOWED_ORIGINS` at the top of `worker.js`.
- **What is stored:** the name you type, username, program, answers and progress, scores
  and the last sign-in. No email addresses, birthdays or passwords.
- **Deleting a student** removes all of their training records right away. Cloudflare can still
  restore an older copy of the database for a limited time.
- **Scores are sent by the student's browser,** and answers are in this public repository,
  so a determined student could fake a pass. A mentor should still watch a student use a tool before clearing them.
- **All mentors share one password.** Change `ADMIN_PASSWORD` when a mentor leaves. To end open admin sessions at once, change
  `SESSION_SECRET` too. That also signs out every student.
- **Unused sign-off table:** the Worker and `schema.sql` still include `mentor_signoffs`. The site no
  longer uses it, and it is safe to leave in place.
- **Backups:** use **Download CSV** on the admin page at the end of each season.
