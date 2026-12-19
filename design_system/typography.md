# Typography

Four faces, each with one job. Three of them are free and web-hosted, so the brand holds
together on a site, in a proposal, in a till screen and on a sign.

| Face | Role | Where |
| --- | --- | --- |
| **NULL** | The logo only | The `kyro.` wordmark. Nothing else, ever. |
| **Archivo** | Display | Headlines, section headings, numbers that need presence |
| **Inter** | Text and UI | Body copy, labels, buttons, forms, documents |
| **JetBrains Mono** | Data | Prices, invoice figures, IDs, dates, code, spec tables |

## NULL stays in the logo

NULL is extremely heavy. That is right for a four-character wordmark and wrong for
everything else: at paragraph size it clots, at heading size it fights the content, and in
a POS screen it is unreadable at a glance. Treating it as logo-only also keeps the mark
distinctive — the one place the brand uses that weight is the place people should remember.

**One exception:** a single word or numeral may be set in NULL as a graphic element on a
poster, cover or shirt, at 64px or above, when it is not acting as text to read. Never two
words. Never in a sentence.

## Archivo — display

Grotesque, structural, tight. Weights 600 and 700 only.

| Style | Size / line | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `display-xl` | 56 / 58 | 700 | −0.02em | Page hero, one per page |
| `display-lg` | 40 / 44 | 700 | −0.02em | Section opener |
| `display-md` | 30 / 36 | 600 | −0.01em | Sub-section, proposal headings |
| `display-sm` | 22 / 28 | 600 | −0.01em | Card titles, table group headings |

Headlines are **sentence case**, not Title Case and never ALL CAPS. Tight tracking is what
makes Archivo read as engineered rather than generic — don't loosen it.

Mobile: step `display-xl` down to 40px and `display-lg` to 30px.

## Inter — text and UI

Weights 400, 500, 600. Default body is `body` (16/26).

| Style | Size / line | Weight |
| --- | --- | --- |
| `body-lg` | 18 / 28 | 400 |
| `body` | 16 / 26 | 400 |
| `body-sm` | 14 / 22 | 400 |
| `caption` | 12 / 18 | 400 |
| `ui-label` | 14 / 20 | 600 |
| `ui-button` | 15 / 20 | 600 |
| `ui-overline` | 11 / 16 | 600, 0.08em, uppercase |

- Measure: **60–75 characters**. On a wide page that means a max width around 640px — not
  the full column.
- Bold (600) for emphasis inside text. Never italics for emphasis; italics only for a
  quoted title.
- `ui-overline` is the one uppercase style in the system — eyebrows, table labels, the
  descriptor under the logo. Use it sparingly.

## JetBrains Mono — data

Everything that is a figure a client will check: totals, invoice numbers, dates, order IDs,
SKUs, response times, API fields.

Mono numerals are tabular, so columns line up — that alignment is the brand claiming
precision without saying a word. Align figures **right** in tables, decimals on the point.

`data-lg` (20/28, 500) for the number a client looks for first: an invoice total, a
dashboard KPI.

## Pairing rules

1. Never more than two faces in one block of content (display + text, or text + data).
2. Never NULL plus Archivo in the same lockup except the logo with its descriptor.
3. Headings get the display face; everything inside them is Inter.
4. No letter-spacing on body text. No justified text, anywhere.
5. Line length and vertical rhythm come from `space-*` tokens: `space-4` between
   paragraphs, `space-12` above a new heading block.

## Fallbacks and documents

Fonts are hosted (Google Fonts) for web; for Word, Google Docs and signage where Archivo
or Inter is unavailable:

| Brand face | Fallback |
| --- | --- |
| Archivo | Helvetica Neue → Arial, −2% tracking on headings |
| Inter | System UI → Segoe UI → Roboto → Arial |
| JetBrains Mono | Consolas → Menlo → Courier New |

Set fallbacks before sending anything to a client's machine — a proposal that reflows into
Times New Roman undoes the whole impression.
