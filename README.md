# Shakhzod Nomozov

[Academic website](https://snomozov.github.io/) · [Curriculum vitae](https://snomozov.github.io/Shakhzod-Nomozov-CV.pdf)

GitHub Pages serves the root of the `main` branch. The site uses HTML, CSS and JavaScript, with no package manager, build step, analytics or external font requests.

## Replace the public CV without editing code

1. Export your updated public CV as `Shakhzod-Nomozov-CV.pdf`. Keep the exact capitalization. Review the references and remove award amounts before uploading.
2. Open [Upload files](https://github.com/snomozov/snomozov.github.io/upload/main) at the repository root. Select only the new PDF and commit the replacement to `main`.
3. After the [Pages deployment](https://github.com/snomozov/snomozov.github.io/actions) finishes, open the [public PDF](https://snomozov.github.io/Shakhzod-Nomozov-CV.pdf) and check its first page. Refresh if the browser shows a cached copy.

Both CV links use the same file. Replacing it keeps the URL stable for applications. The biography, teaching and background sections are edited separately in [index.html](index.html). Keep private documents outside this public repository. Earlier versions remain in Git history.

## Add or replace a headshot

For the first photo, place a web-ready JPEG named `portrait.jpg` in the root. Replace the `<!-- Portrait -->` comment in `index.html` with this markup, then commit both files. The layout adapts automatically. A portrait crop with a 4:5 aspect ratio works best.

```html
<div class="portrait">
  <img src="portrait.jpg" alt="Shakhzod Nomozov" fetchpriority="high">
</div>
```

For later updates, replace only `portrait.jpg`. Check that the image has no location metadata before uploading it.

## Update the website

| Task | File or section |
| --- | --- |
| Change the introduction or contact details | `index.html` under `about` and `contact`. Also review the description and profile metadata at the top. |
| Add a publication | Under `research`, add an `article` with a title, authors, venue and stable link. The current chapter’s citation and data are specific to that chapter. |
| Add working projects | Find `id="working-projects"`, insert entries in `id="projects"`, then remove the section’s `hidden` attribute. Keep it hidden when empty. |
| Update the teaching or appointment history | Edit the `teaching` or `background` section in `index.html`. |
| Update the visual design | `style.css` contains the layout and colors. `mark.svg` is the rosette used in the header and favicon. |
| Update the navigation and citation controls | `site.js` provides progressive enhancements. The core text, links and data table work without JavaScript. |

## Check and publish local edits

Open `index.html` in a browser to preview the page. For a local HTTP preview, run the following command from this repository and visit [the preview](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Before publishing, check the page on a phone and desktop, test the PDF and publication links, and confirm that all names, dates and public contact details are current. For a change to the homepage, use the commands below. List any other intended files explicitly in the staging command.

```sh
git status --short
git add index.html
git diff --cached
git commit -m "Update academic profile"
git push origin main
```

## Sources and credits

The publication chart uses the seven observations for Uzbekistan in Table 1.1 of [Lin, Yu and Nomozov (2024)](https://doi.org/10.4324/9781003473497-1), which credits the World Bank. Its horizontal scale reflects the years between observations.

The locally hosted typefaces are Latin subsets of [Newsreader](https://github.com/google/fonts/tree/main/ofl/newsreader) and [Source Sans 3](https://github.com/google/fonts/tree/main/ofl/sourcesans3), renamed Academic Serif and Academic Sans. See the [serif license](fonts/newsreader-OFL.txt) and [sans license](fonts/sourcesans3-OFL.txt).
