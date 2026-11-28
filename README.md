# DMARCo website

The source of [dmarco.app](https://dmarco.app), the public site of
[DMARCo](https://github.com/dmarcoapp/dmarcoapp). It is plain HTML, CSS, and a
little JavaScript, with no build step, and GitHub Pages serves it.

Problems with DMARCo itself belong in the
[main repository's issues](https://github.com/dmarcoapp/dmarcoapp/issues).

## Layout

| Path | What it is |
| --- | --- |
| `site/` | Everything that is published |
| `site/index.html` | The home page |
| `site/install/index.html` | The install guide |
| `site/404.html` | The page for links that lead nowhere |
| `site/assets/` | The stylesheet, the script, fonts, the logo, and icons |
| `.github/workflows/pages.yml` | Deploys `site/` to GitHub Pages |

The fonts, Inter and Space Mono, are served from the site itself, under the SIL
Open Font License next to them, so visiting it sends no request to anyone else.

## Previewing it

Any static file server works, for example:

```bash
python3 -m http.server --directory site 8000
```

Then open <http://localhost:8000>.

## Deploying

Every push to `main` deploys the site. The workflow also runs once a day, to
write the main repository's star count into the GitHub button, which shows no
number while there are no stars.

The repository's Pages source has to be set to GitHub Actions, and the custom
domain to `dmarco.app`, both under Settings, Pages.

## Writing for the site

The site is updated apart from the code, so it states only what stays true:
what DMARCo does, the DMARC and DNS facts, and the one-line install and upgrade
commands. Settings, intervals, internals, and step-by-step configuration belong
in the [README](https://github.com/dmarcoapp/dmarcoapp#readme), and the site
links there. Every claim still has to hold in the code.

## License

MIT, see [LICENSE](LICENSE).
