# Milkshakes!

This repo is **public**. Cookoutmilkshakereviews.com is a weird, intentionally irreverant, and poorly designed website that rates the most popular milkshakes at the Southern American fast food chain popular with people who have a limited budget and big appetite.

## Background

Katie Quine and Andy Busam created this website in 2017 as a side project while working at Our State Magazine in Greensboro, NC.

In the subsequent months and years, it has gained moderate interest from the small, but loyal, legion of Cook Out Milkshake fans. While readers periodically request new reviews to be added, the site creators have refrained. This is not out of spite, but sheer lack of time, priority, or willingness to learn how to use surge.sh again.

## Development

- **Install dependencies:** `npm install`
- **Run locally:** `npm start` — serves the site at http://127.0.0.1:3000
- **Rebuild CSS** (after editing files in `scss/`): `npm run build:css`
- **Refresh vendor assets** (Bootstrap, jQuery, Font Awesome) after `npm install`: `npm run vendor`

The site uses Bootstrap 3, jQuery 3, and the Start Bootstrap Agency theme. Custom styles live in `css/milkshakes.css`.

## Deployment

The domain is hosted at Namecheap and deployed via [Surge](https://surge.sh). From the project root, run:

```bash
npm run deploy
```

Log in with your Surge account when prompted (only needed the first time). The site is published to **cookoutmilkshakereviews.com**.

## Bugs and Issues

Have a bug or an issue with this site? Open a new issue or just work around it.

## Base Template

This site was created with the Start Bootstrap theme. The code was created by and is maintained by **[David Miller](http://davidmiller.io/)**, Owner of [Blackrock Digital](http://blackrockdigital.io/).

Start Bootstrap is based on the [Bootstrap](http://getbootstrap.com/) framework created by [Mark Otto](https://twitter.com/mdo) and [Jacob Thorton](https://twitter.com/fat).
