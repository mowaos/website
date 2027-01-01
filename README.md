# mowaos.com

The public website of [MO·WA OS](https://github.com/mowaos/mowa-kernel). Plain HTML and CSS, with no build step, cookies or outside resources. One small script, `copy.js`, adds the Copy buttons; the page works without it.

Preview it: `python3 -m http.server 8123 --bind 127.0.0.1`, then open <http://127.0.0.1:8123/>.

## Changing the name, domain or owner

| What | Where |
| --- | --- |
| Name | Page titles, headers and text in `index.html`, `legal.html` and `404.html`; this file |
| Domain and email | `canonical` and `og:url` in `index.html`; `mailto:` links in `index.html` and `legal.html`; this file |
| Owner | Footer of `index.html`; `legal.html` |

The package names and links in `index.html` follow the project's repositories.

## At each kernel or adapter release

Run the commands on the page, and compare the example output with what `npx @mowaos/mcp try` prints.
