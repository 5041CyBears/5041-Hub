# 5041 Hub: Student Developer Guide

Read this if you want to change how the pages look or work. To write a training module, use
`LESSON-AUTHORING-GUIDE.md` instead.

The site is plain HTML, CSS and JavaScript. There's nothing to install or build.

## Try it on your computer

1. Get a copy of the repository, and make a branch.
2. In a terminal, go to the folder and run `python -m http.server 8000`. On a Mac, use `python3`.
3. Open `http://localhost:8000` in your browser. Refresh the page to see a change.

VS Code's Live Server extension works too. Student sign-in only works on the live site. Lessons still save in your browser.

## What draws each page

| Page | Files |
| --- | --- |
| Landing page | `index.html`, `site.css` |
| Training home | `training.html`, `home-training.js`, `training.css` |
| Title area of a module | `training-shell.js`, `training.css` |
| Lessons, activities, final check, certificate | `lesson-engine.js`, `lesson.css` |
| Labs, such as the motor and PID ones | `lesson-widgets.js`, `lesson.css` |
| Resources | `resources.html`, `resources.js`, `resources-data.js`, `site.css` |
| Sign-in and saved progress | `training-account.js`, `training-config.js` |
| Mentor admin page | `training-admin.html`, `training-admin.js`, `training-admin.css` |
| ROAR report | `roar-report.html`, `roar-report.js`, `roar-config.js`, `roar-report.css` |

JavaScript is in `site-assets/js/`, and CSS is in `site-assets/css/`. `site.css` has what every page shares: colors,
the top bar, slanted bars, tabs and the footer.

## The module list

Every module is an entry in `site-assets/js/site-manifest.js`. The training home and the title areas read from it, and
modules appear in the same order as in the file.

| Field | What it does |
| --- | --- |
| `program` | `FRC` or `FTC` |
| `slug` | The module's short name. It has to match `data-module-slug` in the page. Don't change it, because saved progress uses it |
| `title`, `description` | Shown at the top of the module. The training home leaves "FRC" or "FTC" off the title |
| `category` | `Foundations`, `Robot Design`, `Programming` or `Team Operations` |
| `path` | The module's page |
| `lessons`, `minutes` | Have to match the lesson file |
| `image` | The picture at the top of the module. Add `"imageFit": "contain"` for CAD on white, or `"imageAt": "50% 40%"` to choose which part of a photo shows |
| `tile` | The picture on the training home, if it should be different from `image`. Add `"tileFit": "contain"` for a logo, or `"tileAt"` to choose which part of a photo shows |
| `comingSoon` | `true` while the module isn't ready |

Every module needs an `image` or a `tile`, or its picture on the training home will be broken.

## The look

- Red Berry `#980000`, black, grays and white. Audiowide for titles, Droid Sans for headings and
  buttons, Droid Serif for reading.
- Sharp corners and slanted ends. Use the `slab`, `tab` and `meter` classes from `site.css`.
- White for reading, light gray for activities, black for labs.

## Version numbers

Pages load files like this: `site-manifest.js?v=7`. Browsers keep a copy, and the number tells them when there's a new one.
If you change a CSS or JavaScript file that has a number, raise it on **every** page that loads the file. Do it once per
merge, not once per edit. In VS Code, search all files for `site-manifest.js?v=` and replace.

Files without a number, such as the ones in `lessons/` and most pictures, update by themselves in about 10 minutes.

## Before you commit

- Try it at phone width, and with only the keyboard.
- Get an answer wrong, then right. Refresh, and check that it was saved.
- Open the browser's Console and look for errors.
- Look at both the FRC and FTC tabs.
