# Study in Kazakhstan

A small English-language website that helps international students discover universities, study options, admissions and student life in Kazakhstan.

**Live site:** https://dianaorunbayeva.github.io/study-in-kazakhstan/
**Slides:** https://dianaorunbayeva.github.io/study-in-kazakhstan/presentation/slides.html

Exam project for the Web Communication course, University of Milan.

## Purpose and audience

The site is a friendly starting point for:

- high-school graduates thinking about a bachelor's degree abroad
- graduates looking for a master's programme
- parents and advisers who want an overview

It introduces the basics and always links to the official university and government websites for details that change (fees, deadlines, visas).

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero photo, four reasons, numbers strip, featured universities, video, Kazakh proverb |
| Universities | `universities.html` | Six university cards and a comparison table |
| Study options | `programmes.html` | Bachelor's and master's, what to compare, languages, programme links |
| Admissions | `admissions.html` | Six application steps, documents checklist, FAQ |
| Student life | `student-life.html` | Almaty and Astana, photo carousel, video, map, checklist, useful links |

## Features

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- One shared stylesheet with CSS variables for the colours of the Kazakh flag
- Flexbox layouts and a mobile media query (`max-width: 768px`)
- Mobile menu toggled with a few lines of JavaScript
- FAQ built with `<details>` and `<summary>` (no JavaScript)
- Photo carousel with CSS scroll snapping
- YouTube videos in privacy-enhanced mode (`youtube-nocookie.com`)
- A different `<title>` and meta description on every page

## Folder structure

```
study-in-kazakhstan/
├── index.html
├── universities.html
├── programmes.html
├── admissions.html
├── student-life.html
├── styles/style.css
├── js/script.js
├── presentation/
│   ├── slides.qmd        ← Reveal.js slides (Quarto source)
│   ├── slides.html       ← rendered slides
│   ├── custom.scss
│   └── imgs/             ← screenshots used in the slides
├── README.md
└── LICENSE
```

## How to view it locally

Open `index.html` in a browser, or run a small local server from the project folder:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

To rebuild the slides after editing `slides.qmd`:

```bash
cd presentation
quarto render slides.qmd
```

## Tools

HTML, CSS, a little JavaScript, Git and GitHub, GitHub Pages, Quarto and Reveal.js.

## Credits

**Photos** (Wikimedia Commons):

- Big Almaty Lake by Tore Khan, CC BY 2.0
- Night at Esil District, Astana, and Shymbulak, Almaty, by Matti Blume, CC BY-SA 4.0
- Astana city park by Vyacheslav Bukharov, CC BY-SA 4.0
- Nazarbayev University by Dinononozavr1, CC BY-SA 4.0
- Al-Farabi University (two photos) by Alexandru Panoiu, CC BY 2.0
- KIMEP New Academic Building and Olivier Giscard d'Estaing Library by KIMEP, CC BY-SA 3.0
- Satbayev University by LittleT889, CC BY 4.0
- L.N. Gumilyov Eurasian National University by ChelseaFunNumberOne, CC BY-SA 3.0
- SDU University at night by Tunceribrahim, CC0
- Charyn Canyon by Bgag, CC0
- Medeu Skating Rink by Ninaras, CC BY 4.0

**Videos** (YouTube): "Kazakhstan, A Tapestry of Contrasts" by Pete R. (BucketListly); "International Students: Life and Study in Astana" by Visit Astana.

**Fonts:** Poppins and Nunito Sans from Google Fonts.

**Content:** university descriptions are short introductions based on the official websites. This is an independent student project, not an official government or university website.

## Licence

Code released under the [MIT licence](LICENSE). Photos keep their own licences listed above.
