# Rendering options

The following settings describe one optional template. Suggest a composition based on the story, including ideas outside these presets. A different production method is fine when it serves the concept better. Check store requirements separately from creative preferences.

## Small concept samples

Use a separate config and output folder for each direction. Start with one frame per config and render with `--only 1`. When a story needs two or three images, render those together. Compare at the same scale before generating additional sizes.

Set `preset` on the config or override it per frame. Use a short `label` per concept and a BCP 47 `locale` such as `sv-SE`. Supply actual localized UI and copy. Set `direction` to `rtl` or `ltr` to override automatic caption direction and set the storefront reading order.

| Preset | Composition |
| --- | --- |
| `straight` | Default portrait. A straight device with scale 0.94 and no motif. Use `dy` and `deviceScale` to fit. |
| `detail` | Real UI fills the area below the caption. Defaults to top alignment. Use `"closeup": {"y": 65, "zoom": 1.1}` to choose a detail. Optional x and y trim 0–100% of excess width and height. Zoom starts at 1. Remove lifts. |
| `depth` | Warm depth. Alternating tilt, optional brand motif, cropped UI lifts and decorative artwork. Use this explicitly to recover the earlier default composition. |
| `raw` | A real capture with matching aspect ratio and no decoration. Omit headline, sub, stickers, lifts and closeup. Useful as a control and required for landscape. |

For a genuine before/after pair match framing and subject. A shared background can connect frames. Use custom artwork for continuous panoramas. For an image with no copy, adjust the position of the subject or use raw.

## Source material

Use the release UI in a believable state. Inspect existing marketing, release QA and demo captures first. Prefer a consistent appearance across a sequence. Avoid debug banners, personal data and actual customer records. Check [Apple review guidelines §2.3](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata) for accurate representation and purchase disclosures.

For iOS, look for a compatible Simulator build and documented seed or demo arguments before rebuilding. Use a dedicated test simulator. With the appropriate device ID, launch the demo, navigate to the exact proof and capture it. If you override a status bar, clear your override afterward on that device.

```sh
xcrun simctl launch "$UDID" "$BUNDLE_ID" # append the app's verified demo arguments
xcrun simctl io "$UDID" screenshot captures/plan.png
```

For Android use a real Android build and matching state, e.g. `adb -s "$SERIAL" exec-out screencap -p > captures/plan-android.png`. Verify the image before laying it out.

## Configure and run

Copy [example.config.json](../template/example.config.json) into the app's marketing workspace. The example uses illustrative metadata and expects external assets. Replace its inputs, copy, access labels and crops. Use a fresh output directory per locale and treatment. Relative paths, including `out`, resolve from the config. The template interpolates HTML, SVG and CSS, so only render reviewed local configs. Keep generated HTML local because it contains absolute paths.

Run from the skill folder with an absolute config path. Set `CHROME` to the browser executable if Google Chrome is outside the standard macOS location.

```sh
node template/render.mjs "$CONFIG" --html            # check input paths and write local sources
node template/render.mjs "$CONFIG" --only 1,2,3     # opening strip
node template/render.mjs "$CONFIG" --only 2         # iterate
node template/render.mjs "$CONFIG" --size iphone69  # one export size
node template/render.mjs "$CONFIG" --stress         # all sizes with longer-copy checks
```

### Review a render

Open `review.html` in the output root. Switch between simulated Apple search and product page or Play listing and opening strip. Inspect the first frame on its own and compare light and dark storefronts. Scroll the row for later images. Select a frame for the full PNG. Expand the measurements for each concept. A partial render contains only the requested frames. Render from frame 1 to judge an actual opener.

Use `app.name`, `app.subtitle`, `app.description`, `app.icon`, `app.searchTerm` and optional localized `app.action` for context. Supply local PNGs in `app.applePoster`, `app.playPoster` or `app.featureGraphic` to compare with preview media toggled on and off. A Play video poster takes precedence over a feature graphic. Store controls are illustrative. No video plays.

For a comparison, render each direction with its own `out` folder. Run this from the skill folder, passing the destination and actual output directories. Use absolute paths or paths relative to your current directory.

```sh
node template/preview.mjs comparison.html control-out clarity-out difference-out emotion-out
```

The page groups matching sizes and locales. Keep the output directories and original media in place. The reviewer links to local assets and does not upload them. Each render replaces that output's generated review files. A complete opening set for English `iphone69` without a poster also produces the legacy `search-preview.png`. Use `--no-preview` to skip review files. Only deliver final numbered exports from clean size folders for upload.

### What gets checked

- Output dimensions, opaque RGB PNG, image decoding, lift bounds and basic caption fit are hard checks. Fix errors before delivery.
- A 114 px portrait reference (356 px landscape) flags caption text below 8 px. This is a legibility prompt, not a store requirement. Inspect the actual UI and any text inside captures by eye.
- The reviewer samples contrast behind caption text, including emphasis and supporting lines, and flags values below 4.5:1. It samples a few points per text run. Check complex textures and gradients manually.
- On Play a caption bounding box above 20% raises a warning. The box includes whitespace. Check actual tagline area against [platform guidance](platform-differences.md).
- `--stress` adds about 30% more text to a temporary copy of each caption to flag possible overflow. It never writes the longer text to the export. Verify real translations, fonts and direction separately.

| Size key | Portrait output | Capture |
|---|---|---|
| iphone69 | 1320 × 2868 | Default iPhone target. A matching aspect such as 1206 × 2622 also works as input. |
| iphone65 | 1284 × 2778 | Alternate iPhone export |
| ipad13 | 2064 × 2752 | Each frame needs `screenshots.ipad13` |
| play | 1080 × 1920 | Each frame needs `screenshots.play`. Dynamic Island is disabled. |

For landscape append `Landscape` to a size key. For example, use `"sizes": ["iphone69Landscape","playLandscape"]` and per frame `"screenshots": {"iphone69Landscape":"ios-wide.png","playLandscape":"android-wide.png"}`. Dimensions reverse. Use a separate raw config with real landscape captures. No portrait rotation, simulated hardware or cropping is applied.

These are renderer presets. Check [Apple’s current display requirements](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) for the actual app. On [Google Play](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en), prioritize UI in the first three images, keep taglines within 20% of the image, avoid promotional claims and calls to install. For eligibility in screenshot-based recommendation formats, plan at least four qualifying images for apps or three for games. Inspect the stylized device for platform accuracy. Use plain captures if the frame misrepresents the hardware.

## Art direction and controls

- **Color.** Get `brand.accent` from design tokens, the accent color set or icon artwork as six-digit hex. Optional `brand.second` sets the dusk hue. `brand` shades the headline area, `paper` uses dark ink, `deep` uses a dark accent, `dusk` shifts hue, `night` is near black. Choose `ground` by text contrast first. A custom `grounds` entry supplies CSS `bg`, `ink`, `sub`, `em`, `orn`, `floor` and optional boolean `dark`.
- **Motif.** Extract a recognizable path from the icon. Use simple shapes with inherited fill, or `paint: "stroke"` with `strokeWidth`. A PNG luminance mask works best for light artwork on dark. Aim for a faint silhouette just beside the device. Per-frame `motif` accepts fractional center `x` and `y`, width fraction `size`, and `rotate` in degrees. Use `false` if it competes with the words.
- **Type.** Default display stack starts with SF Pro Rounded. Override `fonts.display` and `fonts.text` with installed CSS font stacks. Check actual glyphs. Set `headlineSize` per frame if needed (default 42, supporting text uses `subSize` default 20). Avoid a last line with a stranded word. Check emphasized text against the lightest part of the gradient.
- **Device.** Set `tilt` to `left`, `right` or `straight` to override the preset. `darkDevice`, `deviceScale`, `dx` and `dy` adjust framing. Keep the key proof clear of the bottom crop. Set `island: false` for captures with a cutout already present or hardware without one.
- **Lift.** Measure `crop: [x, y, width, height]` and `radius` in original capture pixels. Multiply preview coordinates by original width divided by preview width. Use clean card edges. Offsets and depth are design units based on a 440-wide phone layout. Start at `z: 110`, `scale: 1.06`. If duplicate text peeks out, try `dx: 28` with left tilt or `-28` with right tilt. Reduce depth or omit the lift if it obscures context. Arrays allow two related lifts when both are essential.
- **Device variants.** A replacement screenshot uses its own crop. The renderer ignores the base lift on overrides unless you supply `lifts` for that size. For example, add these fields to a frame.

```json
{
  "screenshots": { "ipad13": "captures/plan-tablet.png", "play": "captures/plan-android.png" },
  "lifts": { "ipad13": { "crop": [80, 320, 880, 230], "radius": 36 } }
}
```

When editing the renderer, keep any tiled grain below the device and each lift in its own perspective layer. Nested 3D planes, full-frame overlays above the device and SVG turbulence can stall Chrome at 3×. Simplify a stalled frame before changing timeouts.
