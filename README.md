# jasonzzzzzzz.github.io

Personal homepage, built by GitHub Pages with Jekyll. Pushing to the default
branch publishes the site; GitHub rebuilds it in about a minute.

## Where things are

| To change…                         | Edit                                  |
|------------------------------------|---------------------------------------|
| Name, title, affiliation, photo    | `_config.yml` → `author:`             |
| About-me paragraphs, quote         | `index.html`                          |
| Recent news                        | `_data/news.yml`                      |
| Research interests                 | `_data/interests.yml`                 |
| Publications (home + Publications) | `_data/publications.yml`              |
| Co-author links                    | `_data/people.yml`                    |
| Navigation tabs                    | `_data/navigation.yml`                |
| Styles                             | `assets/css/main.css`                 |
| CV                                 | put the PDF at `files/cv.pdf`         |
| Paper PDFs and slides              | `papers/`                             |

The home page lists publications marked `selected: true`; the Publications page
lists all of them, with [Show Selected] / [Show All] filters. Your own name is
bolded automatically. The "CV" link appears only once `files/cv.pdf` exists.

### Add a news item

Add it at the top of `_data/news.yml`:

```yaml
- date: March 2027
  text: Our paper on X was accepted to Y.
```

### Add a paper

Copy an entry in `_data/publications.yml`, put any PDF in `papers/`, and link it
as `url: /papers/<file>.pdf`. Add new co-authors to `_data/people.yml` if they
should be linked.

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
