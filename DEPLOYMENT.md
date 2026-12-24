# Deploying macfolio

The site needs a host that runs Next.js with a server: the contact form uses a
server action, so a static export (GitHub Pages, plain file hosting) won't work.
There is no database.

Node.js 20.9 or newer is required.

## Before the first deploy

1. Check the build locally:

   ```bash
   npm ci
   npm run lint
   npm run build
   npm run start
   ```

2. Fill in the placeholders listed in [README.md](README.md), or accept that they
   will be public. Text in `[square brackets]` shows on the live site.
3. Check the email address in `src/lib/site.ts`. It is shown on the site and
   receives contact messages.

## Vercel (recommended)

1. Push the code to GitHub and merge the branch you want live into `main`.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the detected Next.js settings. No build or output overrides are needed.
4. Add the environment variables below, if you want the form to send.
5. Deploy. After that, every push to `main` deploys to production and other
   branches get preview URLs.
6. To use your own domain, add it under **Settings > Domains** and create the DNS
   records Vercel shows.

## Any Node.js server

```bash
npm ci
npm run build
npm run start -- -p 3000
```

Keep the process running with your host's service manager, and put HTTPS in
front of it. Set the environment variables in the host's configuration, or in a
`.env.local` file next to `package.json`. Never commit that file.

## Environment variables

| Name | Needed | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | To send from the form | API key from [Resend](https://resend.com) |
| `CONTACT_FROM` | With your own domain | Sender, e.g. `Portfolio <hello@yourdomain.com>` |

Without `RESEND_API_KEY` the site works, and the form tells visitors to use
"Open in mail app". After changing a variable on Vercel, redeploy.

### Setting up Resend

1. Create a Resend account and an API key.
2. To try it without a domain, leave `CONTACT_FROM` empty. Resend's test sender
   only delivers to the address on your Resend account, so sign up with the
   address in `src/lib/site.ts`.
3. For real use, verify your domain in Resend and set `CONTACT_FROM` to an
   address on it.

## Before sharing the link

- Add a rate limit for the contact form (for example, a Vercel Firewall rule on
  `POST /contact`). The form only has a hidden field to catch simple bots.
- Open the live site in a private window: intro, lock screen, then desktop.
- Open `/work/lmk` and `/about` directly to check deep links.
- Send yourself a test message.
- Check the site on a phone.
