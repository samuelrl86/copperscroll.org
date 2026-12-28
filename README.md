# copperscroll.org

The one-page website for Copper Scroll. Plain HTML, CSS and a few lines of JavaScript, with no build step.

- `docs/` is the website. Everything in it goes live.
- `docs/index.html` holds the words and pictures.
- `docs/style.css` holds the colors and layout.
- `docs/site.js` holds the payment links. While they are empty, the page says "Orders open soon."

## Hosting

GitHub Pages, from the `docs` folder of the `main` branch. Every push to `main` updates the live site. `docs/CNAME` holds the domain name.

GitHub Pages doesn't allow online stores, so move the site to another host before adding payment links.
