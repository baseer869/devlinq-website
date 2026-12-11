# DEVLINQ website

Marketing site for DEVLINQ: web, native mobile, SaaS and cloud development.

Plain static site with no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Structure

- `index.html`: homepage (all sections)
- `assets/css/style.css`: styles; colours and fonts are set at the top
- `assets/js/main.js`: menus, slider, scroll effects
- `assets/img/`: logo, favicon and photos
- `brand/`: logo files (SVG/PNG, app icon, favicons, social image) and usage notes

## Before going live

- Set the WhatsApp number in `assets/js/main.js` (`WHATSAPP`). While it's empty, those buttons open email.
- Replace the `#` social links in the footer.
- Add Privacy Policy and Terms pages.
- Check the email addresses (`hello@`, `sales@`, `careers@devlinq.com`) match the domain.

Photos: [Unsplash](https://unsplash.com/license). Tech icons: [Simple Icons](https://simpleicons.org) (CC0).
