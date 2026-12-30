# Writing a 5041 training module

A module is one content file in `lessons/`. You write the words and questions.
`site-assets/js/lesson-engine.js` handles progress, saving, grading and the certificate.

## What works

- **Four or five short lessons**, about 5 minutes each.
- **Two or three activities per lesson**, right after the idea they test.
- **Questions about decisions**, not definitions. Use situations from our shop.
- **Wrong answers that sound reasonable.** Each needs a `why` that teaches something.
- **Answers of similar length.** If the longest one is always right, students notice.
- **A final question pool** of at least 15, with some from every lesson. Each try draws 10.

## Make a new module

1. Copy `lessons/motors.js` to `lessons/your-module.js` and replace the content.
2. Copy `FRC-trainings/modules/motors.html`. Change the title, `data-program`,
   `data-module-slug` and the `lessons/` script name.
3. Add the module to `site-assets/js/site-manifest.js` with the same program and slug.
   Add `"comingSoon": true` while you work on it.
4. Go through every lesson, get answers wrong on purpose, then pass the final check.
5. Try it at phone width.

## Blocks

Every lesson has a list of `blocks`, shown in order.

| `type` | What it shows | Main fields |
| --- | --- | --- |
| `text` | Paragraphs | `html` |
| `list` | Bullets or steps | `title`, `items`, `numbered` |
| `cards` | Side-by-side cards | `items: [{ title, html or items, image, alt }]` |
| `image` | A picture | `src` (inside `shared/assets/`), `alt`, `caption` |
| `posters` | Full-width posters with text people need to read | `items: [{ image, alt, html }]` |
| `note` | A highlighted note | `title`, `html`, `warning: true` for the black style |
| `code` | A code sample | `code` |
| `links` | A list of links | `items: [{ text, url }]`, or `file` for `shared/assets/`, or `page` for our site |
| `widget` | An interactive lab | `name` (from `lesson-widgets.js`), `title` |
| `question` | Multiple choice | `id`, `prompt`, `options`, `explain`, `multi: true` for more than one answer |
| `sort` | Sort into groups | `id`, `prompt`, `bins`, `items: [{ text, bin, why }]`, `explain` |
| `order` | Put steps in order | `id`, `prompt`, `steps` (in the right order), `hint`, `explain` |

In a `sort`, `bin` counts from 0. The engine mixes the order of answers, items and steps.

```js
{ type: "question", id: "tools-guard", prompt: "The guard is missing. What do you do?",
  options: [
    { text: "Take it out of service and tell a mentor", correct: true },
    { text: "Use it carefully, standing to one side", why: "The guard is there for when care isn't enough." }
  ],
  explain: "No guard means no use until it's fixed." }
```

## FRC and FTC from one file

Add `only: "FRC"` or `only: "FTC"` to a block, card, list item or question to show it in
one program. Safety, Team Culture and PID work this way.

## Rules to keep

- Every activity `id` must be unique in the file. **Don't change an id after release**,
  because students' saved progress uses it.
- Final questions need a `lesson` that matches a lesson `id`.
- Every image needs `alt` text that says what it shows.
- Say where facts come from in a comment at the top. Check safety content with a mentor.
