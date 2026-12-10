# anass.ch

My bilingual personal site and notebook. I use it to share projects, articles, videos and notes. My technical cybersecurity writing is on [blog.anass.ch](https://blog.anass.ch/).

## Run locally

I use [Hugo](https://gohugo.io/) with layouts in this repository. The current build is verified with Hugo 0.165.0.

```sh
hugo server
```

## Publish in the Notebook

Create one Markdown file in `content/notebook/`. Use the `.md` suffix for English and `.fr.md` for French. Both versions of the Notebook show every entry in its original language. The filename forms its permanent URL, so keep it when editing an existing entry.

Use the original publication date for linked articles and the GitHub repository creation date for projects.

```markdown
---
title: "Something I want to keep"
date: 2026-11-22
format: note
description: "A short introduction for the Notebook."
---

My reflections go here.
```

| Format | Fields for the preview |
| --- | --- |
| `project` | `repository` with the GitHub owner and repository name |
| `video` | `youtubeID` for an inline YouTube video, or `sourceURL` for a link to another provider |
| `article` | `sourceURL` and `source` for the publication’s name, with an optional `sourceTitle` for the original headline |
| `note` | `description` for the feed and Markdown for the full text |

Share quotes as notes using a Markdown blockquote (`>`), followed by the attribution and a link to the source when available.

Article and video entries can have a `previewImage` and a matching `previewImageAlt`. Put local preview files under `static/` and use paths such as `images/reading.webp`. The `description` field is a place for a short summary or a personal takeaway. The Markdown body is optional for entries that already have enough context in their preview.

The article preview links to the source. Add `previewImageCredit` and `previewImageSource` to credit an illustration below the card.

The video thumbnail in the Notebook opens the original video. The entry’s own page has the inline player for YouTube videos.

The homepages feature the three most recent entries. The full Notebook is at `/notebook/` and `/fr/carnet/`. The existing `/projects/` and `/fr/projects/` URLs show the project filter.

The GitHub card on each project’s own page reads public repository metadata at build time. `data/github_repositories.yaml` supplies the last recorded metadata when the API is unavailable.

## Production build

```sh
hugo --environment production --minify
```

Hugo generates the site in `public/`, including the sitemap index and `robots.txt`.

The appearance and footer icons are from [Font Awesome Free by Fonticons, Inc.](https://github.com/FortAwesome/Font-Awesome/blob/6.x/LICENSE.txt), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
