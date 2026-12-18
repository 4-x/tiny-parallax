# Tiny Parallax

> **Archived.** Browsers now do this natively with [CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) (`animation-timeline: scroll()` and `view()`), which run off the main thread and need no JavaScript. Use those instead. This repository stays up as a record of the 2017 approach.

An ultra-lightweight parallax library powered by CSS variables. About 1 KB of JavaScript, no dependencies.

**[Demo](https://4-x.github.io/tiny-parallax/)**

The script does one thing: it writes the scroll position to a CSS variable, `--scroll`, on the root element. The stylesheet does the rest with `calc()` and `transform`. I first wrote this up in 2017 in [Building Dynamic Layouts With CSS Variables](https://gist.github.com/4-x/e0b31777ca0387f9a6c47d2c5d60b6bb).

## Usage

Include the stylesheet and the script:

```html
<link rel="stylesheet" href="tiny-parallax.css">
<script src="tiny-parallax.js" defer></script>
```

Then add a class in the form `par-<direction>-<speed>` to any element:

```html
<div class="par-up-06">Moves up at 0.6× scroll speed</div>
<div class="par-left-12">Moves left at 1.2× scroll speed</div>
```

- **direction:** `up`, `down`, `left` or `right`
- **speed:** two digits from `00` to `20`, read as 0 to 2.0× the scroll distance

Elements that start below the fold are offset so they sit in their normal position when they first scroll into view.

## Accessibility

Motion is turned off for anyone whose system is set to reduce motion (`prefers-reduced-motion: reduce`).

## License

[MIT](LICENSE)
