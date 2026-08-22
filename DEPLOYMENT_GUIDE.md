# How aravrawat.com is deployed

This document explains how the website gets from the files on this computer to
`https://aravrawat.com`. It also records the current GitHub, Vercel, and
Cloudflare setup so it can be understood or repaired later.

## The short version

The production path is:

```text
Files on this computer
        |
        | git push
        v
GitHub repository (main branch)
        |
        | automatic deployment
        v
Vercel project and deployment
        ^
        | DNS records
        |
Cloudflare DNS for aravrawat.com
```

Each service has a different job:

- **GitHub** stores the source code and its history.
- **Vercel** installs the dependencies, builds the Next.js application, hosts
  the result, issues HTTPS certificates, and deploys new versions.
- **Cloudflare** is the authoritative DNS provider. It tells browsers where
  `aravrawat.com` and `www.aravrawat.com` should go.
- **The domain registration** establishes ownership of `aravrawat.com`.
  Registration and DNS are related but separate jobs.

## Current production setup

### GitHub

- Repository: <https://github.com/Arav-R/personal-website>
- Production branch: `main`
- Initial deployed commit: `249d49b` (`Initial personal website`)
- Repository visibility: public

An existing SSH key from this Mac was added to the GitHub account so Git can
push without entering a GitHub password. Its fingerprint is:

```text
SHA256:BksyFGjug6CsG+io4cwlAvMfWcUjN80+PfPl8zm1J2w
```

The private half of the key stays on this computer. No GitHub access token was
created or placed in the repository.

### Vercel

- Team: `arav-r's projects`
- Project: `personal-website`
- Framework preset: Next.js
- Git repository: `Arav-R/personal-website`
- Production branch: `main`
- Temporary Vercel address:
  <https://personal-website-kappa-three-42.vercel.app>
- Primary production address: <https://aravrawat.com>

Vercel watches the GitHub repository. A push to `main` starts a production
deployment automatically. Other branches can be used for preview deployments
without replacing the production website.

No environment variables are needed for the current site. Vercel two-factor
authentication was skipped during the initial setup and should be enabled
later. Vercel's optional model-improvement data sharing was disabled.

### Cloudflare DNS

Cloudflare's nameservers are authoritative for the domain:

```text
logan.ns.cloudflare.com
sharon.ns.cloudflare.com
```

These two DNS records connect the domain to Vercel:

| Type | Name | Target | Cloudflare proxy |
| --- | --- | --- | --- |
| CNAME | `@` | `16297d6847edb7bc.vercel-dns-017.com` | DNS only |
| CNAME | `www` | `16297d6847edb7bc.vercel-dns-017.com` | DNS only |

`@` means the root or apex domain, `aravrawat.com`. Cloudflare supports a
CNAME at the apex by flattening it into IP-address answers when another DNS
server asks for the record.

The records are deliberately set to **DNS only**, shown as a gray cloud in
Cloudflare. Vercel requested this configuration so it can directly validate
the domain, route traffic, and issue the correct TLS certificates. Do not turn
on Cloudflare's orange proxy unless there is a specific reason and the Vercel
configuration is reviewed again.

There were no MX, TXT, or other DNS records when the website records were
created. Consequently, addresses such as `name@aravrawat.com` will not receive
email until an email provider and its MX records are configured.

## What happens when someone visits the site

For `https://aravrawat.com`:

1. The browser asks DNS where `aravrawat.com` is hosted.
2. Cloudflare returns the Vercel destination represented by the apex CNAME.
3. The browser connects to Vercel over HTTPS.
4. Vercel presents a certificate valid for `aravrawat.com`.
5. Vercel serves the latest successful production deployment.

For `https://www.aravrawat.com`, the DNS lookup also reaches Vercel, but the
Vercel domain setting returns a permanent redirect:

```text
HTTP 308
Location: https://aravrawat.com/
```

This makes the apex domain the single canonical address. A permanent redirect
also tells search engines that the two hostnames are not separate websites.

## What was done during the initial release

1. Ran linting, TypeScript checking, and a production Next.js build.
2. Created the initial Git commit.
3. Created the public GitHub repository and pushed `main`.
4. Connected the repository to a new Vercel project.
5. Deployed commit `249d49b` and confirmed the Vercel deployment was ready.
6. Added `aravrawat.com` and `www.aravrawat.com` to the Vercel project.
7. Copied Vercel's exact DNS target into Cloudflare as two DNS-only CNAMEs.
8. Waited for DNS propagation and for Vercel to issue one certificate for
   each hostname.
9. Configured a Vercel `308` redirect from `www` to the apex domain.
10. Verified the live page, redirect, `robots.txt`, sitemap, Git commit, and
    browser console.

During SSH setup, the saved `github.com` host key was stale. It was replaced
only after the new fingerprint was checked against GitHub's official published
fingerprints. GitHub kept a backup at `~/.ssh/known_hosts.old`.

## Publishing future updates

Make changes locally, then validate them:

```bash
npm run lint
npm run typecheck
npm run build
```

Commit and push the change:

```bash
git add .
git commit -m "Describe the update"
git push
```

After the push:

1. GitHub receives the new commit on `main`.
2. Vercel starts a production deployment.
3. Vercel installs packages using `package-lock.json` and runs the Next.js
   build.
4. If the build succeeds, Vercel moves the production domain aliases to the
   new deployment.
5. If the build fails, the existing successful production deployment remains
   available.

The DNS records normally do **not** change for a routine site update. They
point to the Vercel project, not to one particular commit.

## Using preview deployments

For a larger change, create and push a separate branch instead of working
directly on `main`:

```bash
git switch -c feature/example
git push -u origin feature/example
```

Vercel will normally create a unique preview URL for that branch. Review the
preview, merge the branch into `main`, and let the `main` deployment become
production. This is safer than testing a major redesign directly on the live
domain.

## Useful verification commands

Check the apex site:

```bash
curl -I https://aravrawat.com
```

The expected result includes `HTTP/2 200` and `server: Vercel`.

Check the `www` redirect:

```bash
curl -I https://www.aravrawat.com
```

The expected result includes:

```text
HTTP/2 308
location: https://aravrawat.com/
```

Inspect public DNS:

```bash
dig +short NS aravrawat.com
dig +short CNAME www.aravrawat.com
dig +short A aravrawat.com
```

Confirm that the local and GitHub commits match:

```bash
git status --short --branch
git rev-parse HEAD
git rev-parse origin/main
```

## Troubleshooting

### Vercel says "Invalid Configuration"

Check the Cloudflare records first. Both names should point to the exact Vercel
target and both should be DNS only. DNS changes may take time to propagate, so
use `dig` to see what public resolvers currently return before repeatedly
changing settings.

### HTTPS works on the apex but not on `www`

Vercel issues and validates certificates separately for the two hostnames. If
the DNS record is correct, the second certificate may simply still be
provisioning. Check the Domains page in Vercel and wait for valid
configuration before changing DNS again.

### A deployment fails

Open the failed deployment in Vercel and read its build log. Reproduce the
failure locally with `npm run build`. Fix the code, commit it, and push again.
The last successful deployment should continue serving production while the
failed deployment is investigated.

### Git push is rejected

Test GitHub SSH authentication:

```bash
ssh -T git@github.com
```

The expected successful response says that authentication succeeded and that
GitHub does not provide shell access. Do not copy the private SSH key into a
website, chat, repository, or Vercel environment variable.

### Email at the domain does not work

Website DNS and email DNS are separate. Choose an email provider, then add the
provider's exact MX, SPF, DKIM, and DMARC records. Do not replace the website
CNAME records when setting up email.

## Settings that should not be changed casually

- Do not delete or replace the Cloudflare nameservers at the registrar.
- Do not enable the Cloudflare proxy on the two Vercel CNAMEs without reviewing
  the effect on domain validation and TLS.
- Do not remove either domain from Vercel while it is in production.
- Do not point `www` somewhere else unless the Vercel redirect is also updated.
- Do not commit `.env` files, tokens, passwords, or private SSH keys.
- Preserve future MX and TXT records when changing website DNS.

## Recommended follow-up security work

1. Enable two-factor authentication for the Vercel account.
2. Keep two-factor authentication enabled for GitHub and Cloudflare.
3. Review the GitHub SSH key periodically and remove it if this Mac is retired
   or lost.
4. Use preview deployments for significant changes.
5. Keep Next.js and other dependencies updated deliberately, with a successful
   production build before pushing to `main`.
