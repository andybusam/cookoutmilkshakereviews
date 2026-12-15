# Milkshakes!

This repo is **public**. Cookoutmilkshakereviews.com is a weird, intentionally irreverent, and poorly designed website that rates the most popular milkshakes at the Southern American fast food chain popular with people who have a limited budget and big appetite.

## Background

Katie Quine and Andy Busam created this website in 2017 as a side project while working at Our State Magazine in Greensboro, NC.

In the subsequent months and years, it has gained moderate interest from the small, but loyal, legion of Cook Out Milkshake fans. While readers periodically request new reviews to be added, the site creators have refrained. This is not out of spite, but sheer lack of time, priority, or willingness to learn how to use surge.sh again. (Good news: the site no longer uses surge.sh.)

## Development

- **Install dependencies:** `npm install`
- **Run locally:** `npm start`, then open http://127.0.0.1:3000
- **Check for mistakes:** `npm test`. This confirms every grid score matches its breakdown, the grid runs worst to best, every image exists, and no third-party scripts sneak in. It also runs automatically on every pull request.
- **Rebuild CSS** (after editing files in `scss/`): `npm run build:css`
- **Refresh vendor files** (Bootstrap, jQuery, jQuery Easing, Font Awesome) after `npm install`: `npm run vendor`

The site uses Bootstrap 3, jQuery 3, and the Start Bootstrap Agency theme. Custom styles live in `css/milkshakes.css`. All JavaScript is served from this repo, so the site doesn't depend on outside CDNs.

### Adding or editing a review

1. Copy an existing grid card in `index.html` (the `portfolio-item` blocks) and its matching `portfolio-modal` block.
2. Give the modal a new id and point the card's link at it.
3. Make sure the card's score equals the sum of the breakdown, and place the card where it belongs in the worst-to-best order.
4. Add the review to the structured data near the top of `index.html` and to `llms.txt`.
5. Run `npm test`.

## Deployment

The site is hosted on [Cloudflare](https://developers.cloudflare.com/workers/static-assets/) as a static site and deploys automatically whenever `master` changes.

- `wrangler.jsonc` tells Cloudflare to run `npm run build`, which copies only the website files into `dist/`, then serve `dist/`.
- `_headers` sets the security headers (Content Security Policy, HSTS and friends) and cache rules.
- `404.html` is the not-found page.
- `src/worker.js` runs the footer hit counter at `/hits.svg`. The count lives in a Cloudflare Durable Object. To start from a specific number, set `COUNTER_START` in `wrangler.jsonc`. It's set to 7,973,200, the last number the old SimpleHitCounter showed (Nov 2021, via the Wayback Machine).
- `npm run preview` runs the Cloudflare version locally.

### One-time setup

1. In the Cloudflare dashboard, go to **Workers & Pages**, create an application, and import this GitHub repo. Leave the build command empty and the deploy command as `npx wrangler deploy`. The settings in `wrangler.jsonc` take care of the rest.
2. Add the domain to Cloudflare (free plan) and switch the nameservers at Namecheap to the two Cloudflare gives you. The domain stays registered at Namecheap.
3. In the project's **Settings > Domains & Routes**, add `cookoutmilkshakereviews.com` and `www.cookoutmilkshakereviews.com` as custom domains, then add a redirect rule from `www` to the bare domain.
4. Once the new site is live, retire the old Surge project with `npx surge teardown cookoutmilkshakereviews.com`.

## Keeping it safe

- Turn on two-factor authentication for GitHub, Cloudflare, and Namecheap.
- At Namecheap, keep auto-renew on, registrar lock on, and the payment card current. An expired domain is the most common way old sites get hijacked.
- Dependabot opens a pull request each month if a dependency needs an update. Bootstrap stays on version 3 on purpose.
- The whole site is in this repo, so GitHub is the backup. Download a ZIP now and then if you want a copy outside GitHub.

## Bugs and Issues

Have a bug or an issue with this site? Open a new issue or just work around it.

## Base Template

This site was created with the Start Bootstrap theme. The code was created by and is maintained by **[David Miller](http://davidmiller.io/)**, Owner of [Blackrock Digital](http://blackrockdigital.io/).

Start Bootstrap is based on the [Bootstrap](http://getbootstrap.com/) framework created by [Mark Otto](https://twitter.com/mdo) and [Jacob Thorton](https://twitter.com/fat).
