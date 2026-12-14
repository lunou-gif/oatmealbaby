# OatmealBaby website

Static site for the OatmealBaby Every-Season Sleep Sack, hosted on GitHub Pages.

## How to edit
- **Styles, prices, colors, checkout links, email** → top of `shop.js` (the `SHOP` block).
  Each style (Split leg, Bag) has its own `price`, `checkoutUrl` and list of colors.
- **Text** → `index.html`.
- **Look** → `style.css`.
- **Photos** → `images/`. **Videos** → `videos/`.

## Turning on checkout
1. In Stripe, create one Payment Link per style: Split leg ($49) and Bag ($45). Turn on shipping-address collection.
2. Paste each link into that style's `checkoutUrl` in `shop.js`.
3. Commit and push. The site updates in about a minute.

The chosen style and color are sent to Stripe as `client_reference_id` (for example `split_lake`).
Until a style has a link, its Buy button opens a pre-filled order email if `contactEmail` is set, and otherwise shows "Coming soon".

## After editing shop.js or style.css
Bump the `?v=` number on the `style.css` and `shop.js` lines in `index.html` (any new number works, e.g. today's date and time). Otherwise visitors may keep seeing the old file for up to 10 minutes.
