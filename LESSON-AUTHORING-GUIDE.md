# Writing a 5041 training module

A module is one content file in `lessons/`. You write the words and questions.
`site-assets/js/lesson-engine.js` handles progress, saving, grading and the certificate.

## What works

- **Four to eight short lessons**, about 5 to 8 minutes each. Most modules have four or five.
- **Two or three activities per lesson**, right after the idea they test.
- **A picture or diagram for every big idea.** If you can show it, don't just say it.
- **Questions about decisions**, not definitions. Use situations from our shop.
- **Wrong answers that sound reasonable.** Each needs a `why` that teaches something.
- **Answers of similar length.** If the longest one is always right, students notice.
- **A final question pool** of at least 13, with some from every lesson. Each try draws 10.

## Make a new module

1. Copy `lessons/motors.js` to `lessons/your-module.js` and replace the content.
2. Copy `FRC-trainings/modules/motors.html`. Change the title, `data-program`,
   `data-module-slug` and the `lessons/` script name.
3. Add the module to `site-assets/js/site-manifest.js` with the same program and slug, in the place where
   students should meet it. Set `lessons` and `minutes` to match your file, and choose an `image`.
   Add `"comingSoon": true` while you work on it. `STUDENT-DEVELOPER-GUIDE.md` explains every field.
4. Go through every lesson, get answers wrong on purpose, then pass the final check.
5. Try it at phone width.

To find the file behind a module, open its page in `FRC-trainings/modules/` or `FTC-training/modules/`. A comment
near the top names the lesson file. It isn't always the same as the page's name.

## Blocks

Every lesson has a list of `blocks`, shown in order.

| `type` | What it shows | Main fields |
| --- | --- | --- |
| `text` | Paragraphs | `html` |
| `list` | Bullets or steps | `title`, `items`, `numbered` |
| `cards` | Side-by-side cards | `items: [{ title, html or items, image, alt }]`. Add `big: true` for two across with bigger pictures |
| `image` | A picture. Next to a `text` or `list`, it goes beside the words | `src` (inside `shared/assets/`), `alt`, `caption`. Add `wide: true` to put it under the words at full width, for pictures with words in them |
| `views` | Buttons that change the picture, like the swerve module. Good for steps, tabs of an app, or several examples | `html`, `items: [{ title, image, alt, html }]` |
| `posters` | Full-width posters with text people need to read | `items: [{ image, alt, html }]` |
| `note` | A highlighted note | `title`, `html`, `warning: true` for the black style |
| `code` | A code sample | `code` |
| `links` | A list of links | `items: [{ text, url }]`, or `file` for `shared/assets/`, or `page` for our site |
| `widget` | An interactive lab | `name` (from `lesson-widgets.js`), `title` |
| `calc` | Sliders that work out an answer | `title`, `intro`, `inputs`, `outputs`, `say`, `note` (example below) |
| `tryit` | A small HTML editor with a preview | `title`, `intro`, `start` (the starting code) |
| `question` | Multiple choice | `id`, `prompt`, `options`, `explain`, `multi: true` for more than one answer |
| `sort` | Sort into groups | `id`, `prompt`, `bins`, `items: [{ text, bin, why }]`, `explain` |
| `order` | Put steps in order | `id`, `prompt`, `steps` (in the right order), `hint`, `explain` |

These labs are ready to use in a `widget`. Any page that uses one also has to load `lesson-widgets.js` before
`lesson-engine.js`, the way `motors.html` does. You can use the same lab twice in a module.

| `name` | What it does |
| --- | --- |
| `motorLab` | Load and gearing on a motor |
| `pidLab` | Tune P, I, D and gravity on an elevator |
| `swerveLab` | Drive and turn four swerve modules |
| `liftLab` | Compare cascade and continuous elevators |
| `slideLab`, `slideMotorLab` | FTC slides: the belt, and choosing a motor |

In a `sort`, `bin` counts from 0. The engine mixes the order of answers, items and steps.

```js
{ type: "question", id: "tools-guard", prompt: "The guard is missing. What do you do?",
  options: [
    { text: "Take it out of service and tell a mentor", correct: true },
    { text: "Use it carefully, standing to one side", why: "The guard is there for when care isn't enough." }
  ],
  explain: "No guard means no use until it's fixed." }
```

To make a **Find the bug** activity, add `code: true` to a `question`. Each option is one line of the
program, in order, and the line with the bug is the `correct` one. Add `fix` to show the repaired code
afterward. `debugging.js` has examples. Write `&lt;` for `<` and `&gt;` for `>`.

A `calc` block isn't graded. `v` holds the slider values by `id`:

```js
{ type: "calc", title: "Find the ratio",
  inputs: [
    { id: "a", label: "Driver gear", min: 12, max: 60, step: 1, value: 20, unit: "teeth" },
    { id: "b", label: "Driven gear", min: 12, max: 80, step: 1, value: 60, unit: "teeth" }
  ],
  outputs: [{ label: "Ratio", unit: ": 1", digits: 2, calc: (v) => v.b / v.a }],
  say: (v) => v.b > v.a ? "Slower and stronger." : "Faster and weaker." }
```

Titles, labels and link text are plain text. HTML tags only work in `html`, `prompt`, `explain`,
`why`, options, items and steps.

## Look

Follow the 5041 Style Guide: Red Berry `#980000`, black, gray and white, with sharp corners.
`lesson.css` already does this, so don't add colors or fonts in a lesson.

## FRC and FTC from one file

Add `only: "FRC"` or `only: "FTC"` to a block, card, list item or question to show it in
one program. `safety.js`, `team-culture.js`, `pid.js` and
`judging.js` work this way, so a change in one of them shows up in both programs.

## Rules to keep

- Every activity `id` must be unique in the file. **Don't change an id after release**,
  because students' saved progress uses it.
- Final questions need a `lesson` that matches a lesson `id`.
- Every image needs `alt` text that says what it shows.
- **Keep it evergreen.** Leave the year out unless the fact really belongs to one season, and put those in the
  table below.
- Say where facts come from in a comment at the top. Check safety content with a mentor.

## Check these every season

| When | File | What changes |
| --- | --- | --- |
| September | `ftc-foundations.js`, `ftc-portfolio.js`, `judging.js` | FTC game, Iowa dates, portfolio and interview rules |
| September | `ftc-slides.js` | FTC starting size and height limits (R102, R105), the kit's price and part number |
| September | `ftc-java.js`, `ftc-teleop.js`, `ftc-auto.js`, `ftc-debugging.js` | FTC SDK changes |
| October | `awards.js` | FRC award deadlines and character limits |
| January | `frc-introduction.js`, `electronics.js` | FRC game, wire and breaker rules |
| January | `frc-tools.js` | App screenshots, Systemcore pages, Driver Station tabs and keys |
| January | `frc-java.js`, `command-based.js`, `debugging.js`, `pid.js` | WPILib and REVLib names in code samples |
| January | `frc-vision.js` | Camera rules, tag size, and method names in code samples |
| Each fall | `ftc-a301.js`, `ftc-motors-servos.js` | FTC control system rules, A301 prices and ratios |
| Each summer | `shared/assets/tiles/` | The sponsor picture, and photos of the newest robot |
| Each summer | `fundraising.js` | Budget and fundraising totals, from the annual report |
| When 37123's code changes | `ftc-turret.js`, `ftc-vision.js`, `ftc-electronics.js` | Limits, gains and port map |
| When the handbook changes | `safety.js`, `team-culture.js`, `fundraising.js`, `media.js` | Training, ROAR, money and photo rules |

## Pictures

`shared/assets/README.md` covers adding, crediting and replacing pictures. The short version:

- Team photos go in `shared/assets/5041/`. Our own robots are always the best example.
- Faces are fine if everyone in the picture has a photo release.
- A picture from somewhere else needs permission or a free license, and a credit with a link in its `caption`. In a card
  or a view, put the credit in `html`.
- Diagrams work best as `.svg`, in team colors, with words big enough to read on a phone. Use `wide: true`.
