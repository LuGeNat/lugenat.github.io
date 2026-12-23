# Personal portfolio

A Jekyll site for GitHub Pages. You write Markdown, GitHub builds the pages.

## Put it online

1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Upload everything in this folder, including the folders that start with an underscore, to the top level of the repository.
3. Open Settings, then Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.
4. The site appears at `https://YOUR-USERNAME.github.io`, usually within a few minutes. Every later change is rebuilt automatically. If something does not appear, the Actions tab shows the error.

## Where things are

| What | File |
|------|------|
| Name, email, profile links, menu | `_config.yml` |
| About me and hobbies | `index.md` |
| Publications | `_data/publications.yml` |
| CV | `cv.md`, and your own PDF as `cv.pdf` |
| Blog posts | `_posts` |
| Look | `style.css` |
| Picture at the top (`header:` in `_config.yml`) | `_includes/hakone.html` or `_includes/torii.html` |
| Ramen bowl browser icon | `favicon.svg` |
| Name seal at the end of posts | `_includes/hanko.html` |
| Pixel art beside page titles | `_includes/art` |
| Pixel paper lantern (dark mode switch) | `_includes/lantern.html` |
| Pixel rock garden | `_includes/garden.html` |
| Night extras: stars, lantern, fireflies | `_includes/stars.html` and `_includes/night-garden.html` |

## Write a blog post

Add a file to `_posts` named with the date and a short title, for example `2027-01-15-my-topic.md`:

    ---
    title: "My topic"
    ---

    Your text in Markdown.

It gets its own page at `/blog/my-topic/` and appears in the blog list and on the front page. A post dated in the future stays hidden until the site is rebuilt after that date. See `_posts/2026-12-14-example-post.md` for headings, lists, tables, footnotes, code and images.

## Pixel art beside titles

Any page or post can show a picture next to its title. Add one line at the top, below the title:

    art: onigiri

Available: `hanko`, `fuji`, `daruma`, `okuma`, `shinkansen`, `brush`, `onigiri`. Remove the line to show no picture.

## Entries with a date in front

The CV and hobbies use this pattern. Leave an empty line between entries:

    2020 to 2024
    : **Doctorate in your field**
    : University Name, City

## Preview on your own computer (optional)

Install Ruby, then run `bundle install` and `bundle exec jekyll serve` in this folder.
