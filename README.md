# jasonzzzzzzz.github.io

Personal homepage, built by GitHub Pages with Jekyll. Pushing to the default
branch publishes the site; GitHub rebuilds it in about a minute.

The design is "Atlas": a blue sidebar with photo, name, link buttons and
navigation, and a main column of cards. It follows the visitor's light or dark
system setting, and on phones the sidebar becomes a band at the top.

## Where things are

| To change…                              | Edit                          |
|-----------------------------------------|-------------------------------|
| Name, title, affiliation, photo         | `_config.yml` → `author:`     |
| Sidebar buttons and clock               | `_config.yml` → `author:`     |
| About-me paragraphs, quote              | `index.html`                  |
| Recent news                             | `_data/news.yml`              |
| Research interests                      | `_data/interests.yml`         |
| Publications (home + Publications page) | `_data/publications.yml`      |
| Co-author links                         | `_data/people.yml`            |
| Academic genealogy                      | `_data/genealogy.yml`         |
| Sidebar navigation                      | `_data/navigation.yml`        |
| Footer ("Fiat Lux.")                    | `_layouts/default.html`       |
| Colours (at the top) and layout         | `assets/css/main.css`         |
| Buttons, filters, clock behaviour       | `assets/js/site.js`           |
| Tab icon                                | `assets/img/favicon.svg`      |
| CV                                      | put the PDF at `files/cv.pdf` |
| Paper PDFs and slides                   | `papers/`                     |

A sidebar button (Email, Scholar, GitHub, LinkedIn) appears only when its
setting is filled in, and `timezone` drives the local time under the sidebar.
The sidebar photo is `assets/img/jiechen-avatar.jpg`, a square crop of
`jiechen-informal.jpeg`; to use another photo, point `author: avatar:` at a
square image. The "CV" button appears only once `files/cv.pdf` exists.

The home page shows the newest 6 news items; older ones open with
"Show earlier news". It lists the publications marked `selected: true`; the
Publications page lists all of them, with Selected / All and topic filters.
Your own name is bolded automatically.

### Add a news item

Add it at the top of `_data/news.yml`:

```yaml
- date: March 2027
  text: Our paper on X was accepted to Y.
```

### Add a paper

Copy an entry in `_data/publications.yml` and edit it. Besides title, authors
and venue, each entry has:

- `badge`: the short venue name on the square tag (e.g. `MICRO`)
- `kind`: `conference`, `workshop` or `preprint`, which sets the tag's colour
- `tags`: topics; every distinct topic becomes a filter button, so reuse the
  same wording to group papers
- `bibtex`: optional; adds a BibTeX button with Copy

Put any PDF in `papers/` and link it as `url: /papers/<file>.pdf`. Add new
co-authors to `_data/people.yml` if they should be linked.

## Preview locally (optional)

One-time setup on macOS:

```sh
brew install ruby@3.3
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"   # add this line to ~/.zshrc
gem install bundler
bundle install
```

Then, from this folder:

```sh
bundle exec jekyll serve
```

and open <http://localhost:4000>. The site rebuilds when you save a file; refresh
the browser to see the change. Restart the command after editing `_config.yml`.
