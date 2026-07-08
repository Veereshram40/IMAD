# IMAD — Your Success Is Our Priority

Live site: https://veereshram40.github.io/IMAD/

A single-page business site for **IMAD**, a Chennai-based creative & digital
services studio founded by Veeresh Ram. It showcases the services offered
(resume building, poster/thumbnail design, websites, digital marketing, Canva
design, photo/video editing), an About section, client testimonials, and a
contact form.

## Tech stack

Plain front-end, no build step and no framework:

- `index.html` — page structure & content
- `style.css` — all styling
- `script.js` — all interactivity

External resources loaded via CDN:
- Google Fonts (Poppins)
- Font Awesome 6 (icons)

## Project structure

```
IMAD/
├── index.html   # Home, Services, About, Testimonials, Contact sections
├── style.css    # Layout, colors, responsive rules
├── script.js    # Navbar, slider, animations, counters, contact form
└── README.md
```

## How it works

**Navbar**
Adds a `.scrolled` class once the user scrolls past 60px (for a background
change), and highlights whichever nav link matches the section currently in
view. A hamburger button toggles the mobile menu; tapping a link closes it.

**Hero slider**
Cycles background slides every 5 seconds using `setInterval`. Dots let you
jump to a specific slide, which also resets the auto-play timer. Hovering the
hero pauses the slider.

**Scroll reveal**
Elements with the `.reveal` class fade/slide in the first time they enter the
viewport, using an `IntersectionObserver` (threshold 0.12). Siblings inside
the same parent are staggered by 80ms each so groups (like service cards)
animate in sequence rather than all at once.

**Stat counters**
The "Projects Completed / Happy Clients / Services / Years" numbers start at
0 and count up to their `data-target` value over ~1.6s once they scroll into
view, also via `IntersectionObserver`.

**Contact form** — *client-side only, right now*
`handleSubmit()` checks that name, email, and message are filled in and that
the email matches a basic pattern. If valid, it swaps the button to a
"Sent!" state and shows a success message for 4 seconds, then resets the
form. **It does not currently send the message anywhere** — there's no
backend, API call, or email service wired up, so submissions aren't actually
delivered or stored. If invalid, the submit button shakes as feedback.

> To make the form actually deliver messages, the simplest options are a
> form backend like [Formspree](https://formspree.io) or
> [Web3Forms](https://web3forms.com) (add their endpoint as the form's
> `action`), or [EmailJS](https://www.emailjs.com/) if you want to keep
> everything client-side.

**Smooth scroll**
All in-page anchor links (`href="#..."`) scroll smoothly to their target
section instead of jumping.

## Running locally

No installation needed:

1. Clone or download the repo
2. Open `index.html` directly in a browser, **or**
3. Serve it locally for a closer match to production (recommended, since some
   browsers restrict certain features when opened via `file://`):
   ```bash
   # from inside the project folder
   npx serve .
   # or, with the VS Code "Live Server" extension:
   # right-click index.html → "Open with Live Server"
   ```

## Deployment

Hosted via **GitHub Pages** from this repo, serving `index.html` directly
from the root — no build/deploy step required. Any push to the deployed
branch updates the live site.

## Contact

Founded by **Veeresh Ram**
- Email: info.imadcompany@gmail.com
- LinkedIn: [r-r-veeresh-ram-2004me](https://www.linkedin.com/in/r-r-veeresh-ram-2004me)
- GitHub: [@Veereshram40](https://github.com/Veereshram40)

---
© 2026 IMAD. All Rights Reserved.
