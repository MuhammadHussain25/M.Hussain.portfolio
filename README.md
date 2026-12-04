# Muhammad Hussain — Portfolio

Plain HTML, CSS and JavaScript. No build step is required.

## Run locally
Open `index.html` or use VS Code Live Server.

## Projects
- MZG Connect — https://muhammadhussain25.github.io/MZGConnect/
- Flavor Bazzar — https://muhammadhussain25.github.io/FlavorBazzar/

Project descriptions and links are in `js/main.js`.

## Hero image height
Open `css/style.css` and change `--hero-image-height` near the HERO styles:

```css
:root{--hero-image-height:420px}
```

The hero image fills its `.hero-img` container, so adjust this variable rather than the image's HTML `height` attribute.

## Project images
Real screenshots live in `images/` (`mzg-hero.jpg`, `mzg-businesses.jpg`, `flavor-hero.jpg`, `flavor-menu.jpg`). The hero shot is the card thumbnail; both appear in the details popup. Edit `gallery` and `shots` per project in `js/main.js`.

## Contact form setup (Web3Forms)
1. Sign up free at https://web3forms.com with the email that should receive messages.
2. Copy your access key.
3. In `js/main.js`, replace `YOUR_WEB3FORMS_ACCESS_KEY` in `W3F_KEY` with it.

Until a key is added, the forms fall back to opening the visitor's email app.

## Publish on GitHub Pages
Push the contents of the `hussain port` folder to your repository, then enable GitHub Pages from the `main` branch and root folder.
