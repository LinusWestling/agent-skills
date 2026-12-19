# Rendering options

The following settings describe one optional template. Suggest a composition based on the story, including ideas outside these presets. A different production method is fine when it serves the concept better. Check store requirements separately from creative preferences.

## Small concept samples

Use a separate config and output folder for each direction. Start with one frame per config and render with `--only 1`. When a story needs two or three images, render those together. Compare at the same scale before generating additional sizes.

- **Full device.** Try `"tilt": "straight"` to show the whole screen. The default straight scale is 0.94. Adjust `deviceScale` and `dy` to fit the capture.
- **Close-up.** Try `"closeup": { "y": 65, "zoom": 1.1 }` to fill the area below the caption with real UI, without the device. Remove device lifts for this mode. Optional `x` and `y` select how much excess image to trim from the left and top, as percentages from 0 to 100. Both default to 50. Zoom starts at 1. Check important edges on each size.
- **Warm depth.** The example uses tilt and depth. Try a lift if the visitor needs to notice a particular result. A plain ground is possible with custom CSS and `"motif": false`.
- **Paired images.** For a before/after story, match the subject and framing across two real states. A shared background can visually connect them. A continuous panorama spanning frames requires custom artwork outside this template.

Headlines and supporting lines are optional. The template checks space rather than counting lines. On an image without copy, consider moving the subject up with a negative `dy`.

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
node template/render.mjs "$CONFIG"                  # all configured sizes
```

The renderer checks output dimensions, RGB PNG type, image decoding, lift bounds and basic caption fit. Inspect the result too. A partial run can reuse earlier files in the approximate iPhone search preview. For delivery render the complete config to a clean directory and check each numbered PNG. `search-preview.png` simulates an English search result for the first up to three `iphone69` frames. Use `--no-preview` to skip it.

| Size key | Portrait output | Capture |
|---|---|---|
| iphone69 | 1320 × 2868 | Default iPhone target. A matching aspect such as 1206 × 2622 also works as input. |
| iphone65 | 1284 × 2778 | Alternate iPhone export |
| ipad13 | 2064 × 2752 | Each frame needs `screenshots.ipad13` |
| play | 1080 × 1920 | Each frame needs `screenshots.play`. Dynamic Island is disabled. |

These are renderer presets. Check [Apple’s current display requirements](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) for the actual app. On [Google Play](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en), prioritize UI in the first three images, keep taglines within 20% of the image, avoid promotional claims and calls to install. For eligibility in screenshot-based recommendation formats, plan at least four qualifying images for apps or three for games. Inspect the stylized device for platform accuracy. Use plain captures if the frame misrepresents the hardware.

## Art direction and controls

- **Color.** Get `brand.accent` from design tokens, the accent color set or icon artwork as six-digit hex. Optional `brand.second` sets the dusk hue. `brand` shades the headline area, `paper` uses dark ink, `deep` uses a dark accent, `dusk` shifts hue, `night` is near black. Choose `ground` by text contrast first. A custom `grounds` entry supplies CSS `bg`, `ink`, `sub`, `em`, `orn`, `floor` and optional boolean `dark`.
- **Motif.** Extract a recognizable path from the icon. Use simple shapes with inherited fill, or `paint: "stroke"` with `strokeWidth`. A PNG luminance mask works best for light artwork on dark. Aim for a faint silhouette just beside the device. Per-frame `motif` accepts fractional center `x` and `y`, width fraction `size`, and `rotate` in degrees. Use `false` if it competes with the words.
- **Type.** Default display stack starts with SF Pro Rounded. Override `fonts.display` and `fonts.text` with installed CSS font stacks. Check actual glyphs. Set `headlineSize` per frame if needed (default 38). Avoid a last line with a stranded word. Check emphasized text against the lightest part of the gradient.
- **Device.** `tilt` defaults to alternating left/right. `darkDevice`, `deviceScale`, `dx` and `dy` adjust framing. Keep the key proof clear of the bottom crop. Set `island: false` for captures with a cutout already present or hardware without one.
- **Lift.** Measure `crop: [x, y, width, height]` and `radius` in original capture pixels. Multiply preview coordinates by original width divided by preview width. Use clean card edges. Offsets and depth are design units based on a 440-wide phone layout. Start at `z: 110`, `scale: 1.06`. If duplicate text peeks out, try `dx: 28` with left tilt or `-28` with right tilt. Reduce depth or omit the lift if it obscures context. Arrays allow two related lifts when both are essential.
- **Device variants.** A replacement screenshot uses its own crop. The renderer ignores the base lift on overrides unless you supply `lifts` for that size. For example, add these fields to a frame.

```json
{
  "screenshots": { "ipad13": "captures/plan-tablet.png", "play": "captures/plan-android.png" },
  "lifts": { "ipad13": { "crop": [80, 320, 880, 230], "radius": 36 } }
}
```

When editing the renderer, keep any tiled grain below the device and each lift in its own perspective layer. Nested 3D planes, full-frame overlays above the device and SVG turbulence can stall Chrome at 3×. Simplify a stalled frame before changing timeouts.
