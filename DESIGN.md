---
name: FrameGrab
description: A photographer's light-box session for pulling stills and reaction GIFs out of your own footage.
colors:
  safelight: "#ffb340"
  safelight-hover: "#ffbf5c"
  safelight-pressed: "#e39a2c"
  safelight-ink: "#1a1206"
  safelight-dim: "#b7853a"
  safelight-wash: "#2a1d0c"
  film: "#050403"
  base: "#0b0a09"
  shelf: "#100e0c"
  well: "#120f0c"
  table: "#151210"
  raised: "#1c1814"
  raised-hover: "#241f1a"
  raised-pressed: "#2c261f"
  raised-on: "#332b22"
  hairline: "#241f1a"
  rule: "#3a2f22"
  text: "#e9e1d3"
  text-secondary: "#8a7d6b"
  text-muted: "#5a5044"
  mark: "#f4ecdc"
  alert: "#ec8a6e"
  done: "#9fbf8a"
  lens-rim-top: "#4a3b2b"
  lens-rim-bottom: "#1d1813"
  checker-light: "#dcd2c2"
typography:
  display:
    fontFamily: "DIN Alternate Bold, SF Pro, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "DIN Alternate Bold, SF Pro, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "SF Pro Text, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  body-strong:
    fontFamily: "SF Pro Text, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "SF Pro Text, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1
  label-small:
    fontFamily: "SF Pro Text, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "SF Pro Text, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 400
    lineHeight: 1.35
  edge-code:
    fontFamily: "SF Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  group-label:
    fontFamily: "SF Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 600
    letterSpacing: "0.16em"
rounded:
  frame: "1.5px"
  chip: "7px"
  field: "7px"
  panel: "12px"
  lens-picture: "8px"
  lens: "26px"
spacing:
  xxs: "2px"
  xs: "4px"
  s: "8px"
  m: "12px"
  l: "16px"
  xl: "24px"
  xxl: "32px"
  xxxl: "48px"
components:
  chip-primary:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.safelight-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0 13px"
    height: "30px"
  chip-primary-hover:
    backgroundColor: "{colors.safelight-hover}"
  chip-primary-pressed:
    backgroundColor: "{colors.safelight-pressed}"
  chip-primary-outline:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.safelight}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0 13px"
    height: "30px"
  chip-secondary:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0 13px"
    height: "30px"
  chip-secondary-hover:
    backgroundColor: "{colors.raised-hover}"
  chip-secondary-on:
    backgroundColor: "{colors.raised-on}"
  chip-quiet:
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0 13px"
    height: "30px"
  chip-small:
    typography: "{typography.label-small}"
    rounded: "{rounded.chip}"
    padding: "0 9px"
    height: "24px"
  segmented-well:
    backgroundColor: "{colors.film}"
    rounded: "{rounded.chip}"
    padding: "2px"
  segment-on:
    backgroundColor: "{colors.raised-on}"
    textColor: "{colors.text}"
    typography: "{typography.label-small}"
    height: "24px"
  text-field:
    backgroundColor: "{colors.film}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0 10px"
    height: "30px"
  panel:
    backgroundColor: "{colors.table}"
    rounded: "{rounded.panel}"
  loupe-lens:
    backgroundColor: "{colors.film}"
    rounded: "{rounded.lens}"
    padding: "16px"
  project-row-active:
    backgroundColor: "{colors.safelight-wash}"
    textColor: "{colors.safelight}"
  rank-dot:
    backgroundColor: "{colors.safelight}"
    textColor: "{colors.safelight-ink}"
    size: "22px"
  top-bar:
    backgroundColor: "{colors.base}"
    height: "52px"
---

# Design System: FrameGrab

## Overview

**Creative North Star: "The Light-Box Session"**

FrameGrab is a photographer at a light box with a fresh contact sheet. Every held moment of a video is printed as a frame on a length of film, sprocket holes punched along both rebates, an amber edge code under each frame. The keepers get circled in grease pencil and numbered. The loupe is how you look closer. The whole window is dark, warm and quiet so the pictures are the brightest thing in it.

The system is a single fixed tonal ramp of warm near-blacks (the app is dark only), one safelight amber that marks what matters, and a warm white that marks what you're touching. Controls are flat warm-dark chips drawn by the app itself; stock macOS controls do not show, except native menus, which open from chips so they behave like every other menu on the Mac. Density is a working tool's density: compact controls close to the pictures, the pictures given the space.

It refuses the category default: a stock dark shell with rounded thumbnail cards and one blue accent button. Thumbnails here are film frames, not cards.

**Key Characteristics:**
- Stills sit on film strips: a sprocket rebate above and below, frames between, edge codes under each.
- One safelight amber for picks, the current frame and the single primary action. Nothing else glows.
- Selection and keyboard focus are warm white, never amber.
- Picks wear a hand-drawn grease-pencil ring and a numbered amber rank dot.
- DIN Alternate for names and titles, SF Pro for reading, SF Mono for edge codes, times and counts.
- Every control redrawn; keyboard, VoiceOver and Reduce Motion survive the redraw.

## Colors

A warm near-black ramp from raw film to lifted chip, warm off-white type, and one amber light.

### Primary
- **Safelight Amber** (safelight): picks (rings, rank dots, pick counts), the current frame in the loupe and GIF strip, the playhead, frame numbers in edge codes, and the fill of the one primary chip on a surface. Hover lightens to safelight-hover, press deepens to safelight-pressed.
- **Safelight Ink** (safelight-ink): text and marks drawn on an amber fill.
- **Dim Safelight** (safelight-dim): the timestamp half of an edge code, amber printed fainter than the frame number; also the meta line of the active project.
- **Safelight Wash** (safelight-wash): the active project row, safelight seen through the dark.

### Neutral
- **Raw Film** (film): the strips themselves, their rebates, and every dark well (segmented control wells, text fields, slider and progress tracks).
- **Film Base** (base): the window and the top bar.
- **Shelf** (shelf): the project list and the player panel.
- **Image Well** (well): the frame behind a picture before its thumbnail loads (contact sheet, loupe, GIF strip). The code currently writes it as a literal in four places rather than through the palette.
- **Light-Box Table** (table): the surface the strips lie on, and every panel (Detection, loupe mount, GIF editor).
- **Raised** (raised, raised-hover, raised-pressed, raised-on): chips, toasts and hovered rows; raised-on is a chosen segment or a switched-on chip.
- **Hairline** (hairline): 1px dividers between sidebar, top bar and content. **Rule** (rule): panel and field borders and sprocket holes.
- **Warm Paper** (text): all primary type. **Warm Grey** (text-secondary): secondary type, 4.9:1 on base and 4.6:1 on table. **Faded** (text-muted): disabled text and decorative glyphs only, never information.
- **Mark White** (mark): selection outline, keyboard focus rings and viewfinder brackets, the marquee, a switched-on toggle.
- **Warm Red** (alert): problems, in notices and export failures. **Sage** (done): completion ticks.
- **Lens Rim** (lens-rim-top to lens-rim-bottom): the 3px warm gradient rim of the loupe's lens mount, lit from above. Used nowhere else.
- **Checker Light** (checker-light): the second square of the light transparency checker, alternating with warm paper. The dark checker alternates table and raised.

### Named Rules
**The One Safelight Rule.** Amber marks picks, the current frame and the primary action, and nothing else. Exactly one chip on screen is filled amber: when an overlay or the player brings its own primary (Save GIF, Save PNG, Grab This Frame), Pick Best in the top bar drops to the amber outline chip.

**The Warm White Hand Rule.** Whatever the user is touching (selection, keyboard focus, marquee) is warm white. Amber is what the app or the user has judged; white is where the hand is. They never swap.

**The Dark Only Rule.** The palette is fixed values, not appearance-dependent. The window forces dark Aqua so native menus match.

## Typography

**Display Font:** DIN Alternate Bold (ships with macOS), falling back to SF Pro
**Body Font:** SF Pro (system)
**Label/Mono Font:** SF Mono (system monospaced)

**Character:** DIN is the lettering on a photo lab's labels and film boxes; SF Pro is the calm workhorse for everything you read; SF Mono is the edge code printed along every strip.

### Hierarchy
- **Display** (DIN Alternate Bold, 24px): the project name in the top bar and empty-state headlines. Size is a parameter, used at 24.
- **Title** (DIN Alternate Bold, 18px): panel and editor titles (Detection, Make GIF).
- **Body** (SF Pro 400, 13px) and **Body Strong** (600, 13px): body text, control labels, setting names.
- **Label** (SF Pro 600, 12.5px) and **Label Small** (600, 11.5px): chip and segment labels.
- **Caption** (SF Pro 400, 11.5px): help lines and notes under controls.
- **Edge Code** (SF Mono 500, 11px default, tracked 0.04em, tabular digits): frame codes ("07A", bold, amber), timestamps (dim amber), counts, durations, dimensions. Sized 8 to 16 by context; the loupe header sets the code at 16 bold.
- **Group Label** (SF Mono 600, 10px, tracked 0.16em, uppercase, text-secondary): the label of a list group ("PROJECTS") or the label column of a form row in a panel ("SIZE", "FRAME", "MOTION", "CAPTION", "EDGES", "CROP", "BACKDROP", "ADVANCED").

### Named Rules
**The Edge Code Rule.** Numbers that come off the film (frame numbers, times, counts, durations, sizes) are set in tracked mono. Words you read are set in SF Pro.

**The Labels Name Controls Rule.** The uppercase mono group label names a list or a row of controls beside or below it. It never sits above a headline or title as decoration.

## Layout

A fixed window grammar: a 228px project list on the left (shelf), a hairline, then a 52px top bar over the light box. The traffic lights are moved down to sit centred in the top bar; when the project list is hidden the bar leaves 84px for them. The window has no drawn title bar; empty top-bar space drags the window and double-click zooms it. Minimum window 860 × 560.

The top bar carries the project name large on the left with its edge-code meta beside it, then the actions on the right: Detection, Player, Make GIF, Remove Background, Pick Best (split, primary) and Export (split). A selection count rides inside a chip in edge code ("×3"). The bar narrows by shortening labels, never truncating them: below 1000px wide the chips read GIF, Remove BG and Pick 12, and below 1100px the project meta steps aside.

The light box is the table inset 24px from its surroundings, with a soft amber glow spilling past it into the margins. On it, strips run full width with 18px between strips; frames sit 8px apart inside a 14px strip inset, and the number of frames per strip comes from the thumbnail size slider in the footer. Panels (Detection, GIF editor, Remove Background) and the loupe lens are laid over the window, never in a separate window. The loupe sits over the frame it came from, as far as the window allows, with its actions on the dimmed sheet below it. The player opens as a panel under the sheet: its video well is sized exactly to the picture's aspect at the panel's height, and the controls and legend take the leftover width.

Every gap and inset comes from the 4-point spacing scale (2, 4, 8, 12, 16, 24, 32, 48).

## Elevation & Depth

Depth is tonal first: each step up the warm ramp (film, base, shelf, table, raised) reads as a layer nearer the eye. Shadows are soft, black and ambient, used only where something genuinely floats over the window. The one coloured light is the safelight glow under the table.

### Shadow Vocabulary
- **Panel float** (black 55%, 28px blur, 16px down): Detection, the GIF editor and the Remove Background editor.
- **Lens drop** (black 65%, 30px blur, 18px down): the loupe's lens mount, the deepest object in the app.
- **Toast float** (black 50%, 16px blur, 8px down): toasts and banners at the foot of the sheet.
- **Overlay card** (black 60%, 18px blur, 10px down): the empty, analysing and missing-video cards.
- **Arrival glow** (2.5px safelight outline with a safelight 90% glow, 14px blur, fading out over 1.4s): a frame that has just landed on the sheet from Grab This Frame. Transient only.
- **Safelight bloom** (safelight 13%, 40px blur, no offset) plus the elliptical safelight glow (safelight 16% at centre, fading to clear): behind the light-box table only.
- **Mark lift** (black 50 to 60%, 1.5 to 2px blur): keeps small marks legible over pictures (rank dot, viewfinder brackets, slider knob).

### Named Rules
**The Only Glow Rule.** The safelight bloom belongs to the light box, and the only other glow is a frame developing: a just-grabbed frame arrives overexposed and soft, comes up to full over about a second, while a safelight glow around it fades out (Reduce Motion keeps only the fading glow). No surface or control glows at rest.

## Shapes

Film is nearly square: picture frames are clipped at 1.5px, like a printed frame line, and selection and current-frame outlines are square-cornered. Controls are gently rounded at 7px (continuous corners); panels at 12px. The loupe lens is the one heavy rounded object: a 26px mount, with the magnified picture inside it at 8px behind a 1px black line, because it is seen through glass rather than printed on film. Split chips join with 2px inner corners. Tracks, toggles and the playhead cap are capsules. Sprocket holes are 11 × 7 rounded rects on a 24px pitch (smaller on the loupe, GIF and player strips). The grease-pencil ring is the one hand-drawn line: a loose wobbly oval (superellipse exponent 2.7) that overshoots its start, drawn twice (2.6px heavy, plus a faint 40% pass), its wobble fixed in points. On the sheet it loops about 5px above and below the picture, inside a 10px top rebate and a 10px gap to the edge code, staying 2px clear of both; its sides stay within half the gutter.

## Components

### Buttons (chips)
Flat warm-dark slips on the light box; the real Button underneath keeps keyboard and VoiceOver.
- **Shape:** gently rounded (7px), 30px tall (24px small), 13px side padding (9px small), label weight semibold, icon at 11px with a 6px gap.
- **Primary:** safelight fill, safelight-ink text. One per screen.
- **Primary outline:** raised fill with a 1.5px safelight border and amber text, used when another surface's primary is the filled one.
- **Secondary:** raised fill, warm paper text; hover raised-hover, press raised-pressed; a switched-on toggle chip (Player) sits on raised-on.
- **Quiet:** no fill until hovered, warm grey text that warms to paper on hover.
- **Split:** a chip and a chevron chip joined, the chevron opening a native dark menu directly under it.
- **Icon button:** 28px square, no fill until hovered, warm grey glyph.
- **Disabled:** 40% opacity (icons 35%). Hover transitions ease out over 0.12s.

### Segmented choice
A row of choices in a raw-film well with a hairline edge and 2px inset; the chosen segment is lifted to raised-on with paper text. Never amber.

### Inputs / Fields
- **Text field:** a dark film well (30px, 7px corners, 1px rule border), paper text, warm grey placeholder, amber caret.
- **Focus:** the border becomes 1.5px mark white.
- **Switch:** 32 × 18 capsule; off is a film slot with a rule border and a grey knob, on fills warm paper with an ink knob.
- **Slider:** a 5px film track, the filled part warm grey, a 14px paper knob with a small lift.
- **Progress:** a 4px film track filled in paper (or a given tint).

### Focus
Every control draws its own focus: a 1.5px mark-white ring 3px outside the control, following its corner radius. System focus rings are off. Frames on the sheet show focus as viewfinder brackets instead (four warm-white corners with 14px arms, 1.75px) set on the corners of the frame's piece of rebate, outside anything the grease-pencil ring can reach, and distinct from the 2.5px solid selection outline.

### Cards / Containers (panels)
- **Corner Style:** 12px.
- **Background:** table.
- **Border:** rule at 80%.
- **Shadow Strategy:** panel float.
- **Internal Padding:** 16 to 18px.

### Navigation (project list)
A quiet list on the shelf under a "PROJECTS" group label: each row is the project name (SF Pro 14 semibold) over an edge-code meta line ("86 stills · 3:52"). Hover lifts to raised; the active row sits on safelight-wash with the name in amber and the meta in dim amber. Rows have 6px corners.

### Film strip and frame (signature)
Raw film, a sprocket row above and below, frames between. Under each frame an edge code: the frame number in bold amber, the timestamp in dim amber, then small grey markers for grabbed-by-hand or fine-tuned frames and, at wide sizes, gesture tags. A selected frame gets a 2.5px mark-white outline and a faint white lift on its piece of rebate. A pick wears the grease-pencil ring and a 22px rank dot at its top right; where neighbouring frames are both picks, the facing sides of their rings pull inside the frame so rings never touch. Short "film leader" strips of bare frames carry the empty, analysing and missing states, lit amber when developing.

### Loupe (signature interaction)
A magnifier laid over the dimmed sheet, set above the frame it came from and growing out of it. The lens mount is raw film, a 16px bezel all round, 26px corners, a 3px lens-rim gradient and a 1px black inner line, with the lens drop shadow. Inside: the picture, then the strip of neighbouring frames (current frame outlined amber, each frame's offset in edge code, the sharpest marked with an amber peak and SHARPEST, the detected frame with a white ring and DETECTED), then a printed line along the bottom of the mount in edge code (frame code in bold amber, time, PICK n, the fine-tune note, the frame size). The actions sit outside the lens on the dimmed sheet below. There is no close button; Esc, Space, Done or a click outside put it down. Frame stepping runs along the strip.

### Editor overlays (Make GIF, Remove Background)
One build for every editor laid over the sheet: a panel with a title in DIN and an edge-code source line beside it ("from 08A · 0:22.70"), an icon close button, the picture stage, a hairline, label rows (group label in an 84px column, then the control), a hairline, and a footer with a mono or caption note on the left and the actions on the right: quiet Done or Cancel, secondary where needed (Copy), and the amber primary last (Save GIF…, Save PNG…), bound to Return. Working and empty states sit in the stage on a base-tinted capsule or card ("Lifting the subject…" in edge code over the frame at 30%).

### Transparency backdrop
A quiet warm 10px checker behind a cut-out, switchable Dark (table and raised) or Light (warm paper and checker-light) with a segmented choice, so edges can be judged against both. Never a grey checker.

### Toasts
A raised slip (44px tall, 10px corners, rule border, toast float) rising from the foot of the sheet.

## Do's and Don'ts

### Do:
- **Do** put every still on a film strip with sprockets and an edge code; never as a free-floating card.
- **Do** keep exactly one filled amber chip on screen, and switch others to the amber outline when an overlay owns the primary.
- **Do** mark selection, focus and the marquee in mark white, and picks in amber.
- **Do** set numbers that come off the film in tracked mono with tabular digits.
- **Do** draw every control in the chip vocabulary with its own warm-white focus ring, keeping a real control or accessibility representation underneath.
- **Do** honour Reduce Motion: drop animated transitions and flashes when it's on.
- **Do** take every gap from the 4-point scale and every colour from the palette.

### Don't:
- **Don't** use amber for selection, focus, hover or decoration; it means picked, current or primary.
- **Don't** give any surface other than the light box a coloured glow.
- **Don't** let a stock macOS button, segmented control, slider or text field show; native menus are the one exception.
- **Don't** round frames on a film strip beyond 1.5px or put them on rounded cards; only the picture seen through the loupe lens is rounded.
- **Don't** add a light appearance on top of these values; the palette is dark only.
- **Don't** use text-muted for anything a user needs to read.
