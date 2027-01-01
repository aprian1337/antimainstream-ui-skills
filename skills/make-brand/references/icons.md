# Favicon, app icon, social image and interface icons

All of these come from the brand. If there is no logo yet, start with [logo.md](logo.md): a favicon made first becomes the logo by accident. Until then, use the first letter of the name in the page's own typeface on a plain color, and call it a placeholder. An emoji, a framework's default icon or a stock sparkle is not a favicon.

## Favicon

It is seen at 16px among twenty others, on light and dark tabs.

- **Draw for the size.** Take the one part of the logo people would recognize, fill the square with it, and drop the name, thin lines and small gaps. Lines under 1.5px at 16px turn to gray dust.
- **Dark tabs:** an SVG can change with `@media (prefers-color-scheme: dark)` inside its `<style>`. If one color works on both, that is simpler.
- **Check it in a real tab,** next to the sites your users have open.

Make the files from the finished SVG:

```bash
node <this skill>/scripts/logo-sheet.mjs mark.svg --export public --background "#0b5d4e" --name "Product"
```

Give a simpler drawing for small sizes with `--small mark-small.svg`. You get:

| File | Used by |
| --- | --- |
| `favicon.ico`, 32px | Older browsers and tools that ask for this address |
| `icon.svg` | Current browsers |
| `apple-touch-icon.png`, 180px, filled background, margin | iPhone and iPad home screen |
| `icon-192.png`, `icon-512.png` | Android and installed web apps |
| `icon-mask-512.png`, mark inside the middle circle | Android, which cuts icons into its own shapes |
| `site.webmanifest` | Names the three above. An existing one is left alone |

It prints the lines for `<head>`. Put `favicon.ico` at the root of the site. Frameworks with their own convention (such as an `app/` folder for icons) come first: follow theirs.

## App icon

- One idea, few filled shapes, a plain or softly graded background. No words, except a letter that is the mark itself.
- Not a screenshot, not a button or a panel from the app, not a photo.
- Give square artwork with no rounded corners. The system cuts the shape. Keep the important part in the middle.
- Leave out shadows, shine and glass that the system adds itself.
- People can switch to dark, clear and tinted icons, so it has to work in one tone. The same shapes in every version.
- iOS, iPadOS and macOS take 1024 by 1024px, best in layers. Android takes a foreground, a background and a one-color layer. Read the current guide of the platform first, because these rules change every year.

## Social image

1200 by 630px: the product or its strongest picture, the name, and one line people can read at 300px wide. The logo alone on a color wastes the place. Set `og:image` with a full address and `og:image:alt`.

## Interface icons

They are not small logos. Their job is to be understood without being looked at.

- **Ask if it is needed.** A word is clearer than most icons. Keep icons for what people find again and again, and put the word beside all but the few everybody knows (search, close, back, play).
- **Take a good set** (Phosphor, Lucide, Tabler, Material Symbols) and stay in it. Draw your own only for things special to this trade, and draw those to match the set.
- **When you draw:** one grid (24px is usual), the same margin, one stroke weight, one kind of corner and line end, the same viewing angle. Circles, squares and tall shapes get slightly different sizes so they look equal.
- **Draw again for small sizes.** An icon made for 24px loses its gaps at 16px.
- **One meaning each,** everywhere in the product. Filled for selected and outline for not selected is a good pair, and not a decoration.
- **Use `currentColor`,** so that the icon follows its text. Give a button that has only an icon a name with `aria-label`, and hide icons beside text with `aria-hidden="true"`. The place to press is at least 44px even if the icon is 20px.
- **Test:** show the set in one row, without words, blurred. None should be heavier or larger than the rest. Then cover the labels: would a new user guess right? If not, the label stays.
- Do not use the logo as an icon for a feature, or a feature's icon as the logo.
