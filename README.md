# Rembayung Website — Standardized Project

## Folder structure

```text
rembayung-website/
├── index.html
├── about-us.html
├── menu.html
├── news-activities.html
├── reservations.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── restaurant-interior.jpg
    ├── restaurant-exterior.jpg
    ├── restaurant-interior-detail.jpg
    └── food and drink images
```

## Shared coding standards

- All pages load the same `css/style.css` file.
- All pages load the same `js/script.js` file.
- All local images are stored in the `images/` folder.
- HTML and CSS class names use `kebab-case`.
- JavaScript variables and functions use `camelCase`.
- Shared design tokens are defined in `:root` in `css/style.css`.
- The shared JavaScript handles mobile navigation, menu category filtering and the demonstration reservation form.

## Run locally

Open `index.html` in a browser. For best results, use a local development server such as VS Code Live Server.

## Important notes

1. The reservation form is a front-end demonstration only. It does not create or send a real booking.
2. Restaurant facts, menu prices, opening hours and contact information must be verified before publication.
3. Google Fonts require an internet connection. System font fallbacks are included.
4. Check the licence and attribution requirements for every image before submitting or publishing the website.
5. `news-activities.html` is the standardized filename for the News & Activities page. Update any external links or bookmarks that still point to `news.html`.
