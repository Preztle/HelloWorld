# Hello World app

A small guestbook for learning the Git, database, and hosting workflow. The page is static; it sends requests to a hosted Supabase database.

## Configure the database connection

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `database/setup.sql`. The same schema is kept as a versioned migration in `supabase/migrations/` so changes can later be deployed from Git.
3. Copy `config.example.js` to `config.js`.
4. Put the project URL and publishable key in `config.js`.
5. Serve the folder locally (for example, run `python3 -m http.server 8000` from this folder and open `http://localhost:8000`).

`config.js` is ignored by Git. The publishable key is designed for browser use, but the database's row security policies still decide what it can do. Never use a secret or service role key in this file.

## Files

- `index.html` is the page structure.
- `style.css` controls appearance.
- `app.js` loads and saves guestbook messages.
- `database/setup.sql` creates the table and public guestbook access policies.

## Next learning steps

1. Connect the hosted database and learn what its access rules allow.
2. Create a remote GitHub repository and push the project.
3. Publish the app and embed it in a Squarespace page.

This open guestbook is for learning. Before using it with real users or sensitive data, add abuse protection and decide whether messages should be private or require sign-in.
