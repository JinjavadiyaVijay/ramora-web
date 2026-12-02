# 04 — Domain, DNS and deployment

Checked from public records on 2 Dec 2026. Nothing was changed: no DNS edits, no deployments.

## 1. Domain findings

### ramora.com is not at GoDaddy

| Check | Result |
|---|---|
| Registrar | **IONOS SE** (not GoDaddy) |
| First registered | 25 Feb 1999 |
| Expires | 25 Feb 2027 |
| Status | `clientTransferProhibited` |
| Nameservers | `ns1055.ui-dns.com / .org / .de / .biz` (IONOS) |
| A record | `74.208.236.132` (IONOS hosting), same for `www` |
| AAAA | none |
| MX | `mx00.ionos.com`, `mx01.ionos.com` |
| SPF | `v=spf1 include:_spf-us.ionos.com ~all` |
| DMARC | CNAME to `dmarc.ionos.com` (`p=none`) |
| DNSSEC | not signed |
| `http://ramora.com/` | `404 Not Found` from nginx |
| `https://ramora.com/` | TLS handshake fails; no working certificate |

The domain has been registered continuously since 1999, sits at IONOS, and has IONOS email configured. **That does not match "purchased through GoDaddy".** Either Ramora holds it through an IONOS account, or it belongs to someone else.

### Domains that are at GoDaddy

| Domain | Registered | State |
|---|---|---|
| `ramora.in` | 3 Feb 2026 | GoDaddy nameservers, shows GoDaddy's parking page |
| `ramoradev.com` | 26 May 2022 | GoDaddy nameservers, GoDaddy email (`secureserver.net` MX, DMARC `p=reject`), website certificate expired |

`ramoratech.com` and `ramoratechnologies.com` could not be looked up. `ramora.dev` is not registered.

The contact email on the current site is `info@ramoradev.com`, which fits `ramoradev.com` being the company's working domain.

### What to do first

Log in to GoDaddy, open **My Products → Domains**, and note which names are listed. Then:

- If `ramora.com` is there, the public registrar record is wrong in a way that would be very unusual; send a screenshot and it will be rechecked.
- If Ramora has an **IONOS** login for `ramora.com`, the plan below works with IONOS in place of GoDaddy. Renew the domain: it expires on 25 Feb 2027.
- Otherwise, **plan as if `ramora.com` is not Ramora's.** A 1999 registration at another registrar, a 404 page, and someone's email configured on it point that way. Buying it from its owner is a separate, possibly expensive, project.

If it is not Ramora's, the choice is between the two domains that are:

| | `ramora.in` | `ramoradev.com` |
|---|---|---|
| For | Short, clean, matches the company name | The company's email already lives here; registered since 2022 |
| Against | No email on it yet; `.in` is a country domain, though fine for an Indian company selling abroad | "dev" reads like a test site |

Whichever is chosen, **the website and the email address should be on the same domain**: a site on one and email on another is a mismatch buyers notice. The other domain then redirects to it. The leaning here is `ramora.in` with company email added to it, but this is the owner's call.

Every later step depends on this answer.

## 2. Hosting

**Recommendation: stay on Cloudflare Workers static assets, and connect it to GitHub.**

- The current site is already there.
- Static asset requests are free and unlimited on the free plan.
- Cloudflare now directs new projects to Workers; Pages is supported but gets no new features.
- Workers Builds gives automatic deploys on push, a preview URL per branch, and rollback across the last 100 versions.
- A company site is allowed on the free plan. Vercel's free plan is non-commercial only (Pro is $20/month). Netlify's free plan caps at about 20 production deploys a month.

Alternatives considered: Vercel (cost, and built around Next.js, which this plan does not use), Netlify (deploy cap), GitHub Pages (no server-side form handler, no previews).

## 3. Connecting the domain

Cloudflare Workers custom domains require the domain's **DNS to be hosted at Cloudflare**. The registrar (GoDaddy or IONOS) stays the same; only the nameservers change.

Order of work, for whichever domain is chosen:

1. Add the domain to Cloudflare (free plan). Cloudflare scans and imports existing records.
2. **Check every mail record was imported** before going further: MX, SPF (TXT), DMARC. Add the mail provider's DKIM and autodiscover records by hand from the provider's own settings page; the automatic scan often misses them. A missed record breaks company email. `ramoradev.com` has the GoDaddy mail set; `ramora.in` has no email today.
3. Set every mail record to "DNS only" (grey cloud), never proxied.
4. Delete the imported records for the bare domain and `www` that point at the old host or parking page. An existing record there blocks step 8.
5. Delete nothing at the old DNS host.
6. At the registrar, replace the nameservers with the two Cloudflare gives.
7. Wait for Cloudflare to mark the zone active (minutes to a few hours).
8. In the Worker's settings, add the custom domains: the bare domain and `www`.
9. Cloudflare issues the certificate automatically. Turn on "Always Use HTTPS".
10. Redirect `www` to the bare domain (one redirect rule).
11. Switch off or redirect the old `workers.dev` address so the site does not exist at two addresses.

HTTPS: automatic through Cloudflare. HSTS is switched on only after a week of clean running, because it is hard to undo.

## 4. Build and deploy process

- `main` branch → production. Any other branch → a preview URL.
- Build command `npm run build`, output `dist/`, declared in `wrangler.jsonc` (`assets.directory: "./dist"`).
- Pull requests run the checks (type check, build, link check) before merge.
- Preview URLs on `workers.dev` are sent with `noindex`, so previews do not reach search engines.

### Environment variables

| Name | Purpose | Where set |
|---|---|---|
| `TURNSTILE_SECRET_KEY` | Verifies the contact form's spam check | Cloudflare secret |
| `CONTACT_TO` | Inbox that receives enquiries | Cloudflare variable |
| `CONTACT_FROM` | Sender address on the site's own domain | Cloudflare variable |
| `RESEND_API_KEY` | Only if Resend is used instead of Cloudflare Email Sending | Cloudflare secret |

Form email is sent from the site's domain, so that domain needs the sending service's SPF and DKIM records added. `ramoradev.com` currently rejects any mail that fails this check (DMARC `p=reject`), so this step cannot be skipped if that domain is used. Cloudflare's own sending feature is in beta and, on the free plan, delivers only to addresses that have been verified, which is all a contact form needs.

The Turnstile site key is public and lives in the code. No secrets go in Git.

## 5. Launch checklist

Before switching the domain:

- [ ] The four old addresses redirect: `/about-us.html` → `/about/`, `/hire-developers.html` → `/hire/`, `/service-details.html` → `/services/`, `/project-details.html` → `/work/`.
- [ ] Contact form delivers to the real inbox, from the production domain.
- [ ] Checked on a real mid-range Android phone and an iPhone, not only a resized desktop window.
- [ ] Lighthouse on mobile: performance ≥ 90, accessibility ≥ 95.
- [ ] `sitemap.xml` and `robots.txt` correct; canonical URLs point at the production domain.
- [ ] Company email still sends and receives after the nameserver change.

After switching:

- [ ] `https://` loads on apex and `www`; `http://` redirects.
- [ ] Add the domain to Google Search Console and submit the sitemap.
- [ ] Watch the form inbox and Cloudflare analytics for a week.

## 6. Rollback

- **Bad deploy:** Cloudflare dashboard → Worker → Deployments → roll back to the previous version. Takes seconds.
- **Bad DNS change:** set the registrar's nameservers back to the old ones. The old DNS zone is left untouched until the new one has run cleanly for two weeks.
- **Old site:** kept in Git history and in the `legacy/` folder until launch is confirmed.

## 7. Access needed later (not now)

| What | Why | Who |
|---|---|---|
| Registrar login for the chosen domain (GoDaddy or IONOS) | Change nameservers | Ramora, done by the account owner |
| Cloudflare account that hosts the current Worker | Add the domain, connect GitHub, set secrets | Account owner |
| GitHub repo admin | Authorise Cloudflare's GitHub app | Repo owner |
| The enquiry inbox address | Form delivery and testing | Ramora |

The account owner performs the logins and the nameserver change. Credentials are not shared in chat.

## 8. Known risks

- **Domain ownership** (section 1) is unresolved and blocks the launch plan.
- **Email outage** if mail records are not copied before the nameserver change.
- Cloudflare's free form-email feature (Email Sending) is in beta. Resend's free tier (3,000 emails a month) is the fallback.
- The public repo `ramora-website` and the private repo `ramora` both exist. Pick one as the deploy source before connecting Cloudflare, so the two do not drift.
