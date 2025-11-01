# My Bookshop (Coursework Demo)

A small static site demonstrating semantic HTML, responsive CSS, accessible navigation, and a dummy card form (no real payments).

## Structure

```
my-bookshop/
├── index.html
├── pay.html
├── success.html
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── json.js
└── image/
    ├── logo.png
    ├── mastercard.png
    ├── visa.png
    ├── american-express.png
    ├── discover.png
    ├── Introduction-to-the-Theory-of-Computation.jpg
    ├── Structure-and-Interpretation-of-Computer-Programs-(SICP).jpg
    ├── Clean-Code-A-Handbook-of-Agile-Software-Craftsmanship.jpg
    └── Algorithms.jpg
```

## Local preview

Use any static server (for example, Python):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Notes

- Pages `pay.html` and `success.html` are marked with `noindex, nofollow` and a basic Content-Security-Policy for safe demo sharing.
- The payment form uses `autocomplete` tokens (`cc-number`, `cc-exp-month`, `cc-exp-year`, `cc-csc`) and keeps all validation in JS.
- This is a **demo only**. Do not collect real card data. Replace the client-side logic with a payment provider sandbox if required.
