# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static Astro site with Tailwind, deployed on Netlify (same setup as the Stillread site, ~/Sites/stillread.app). It sells and supports the native macOS app FrameGrab; DESIGN.md is the app's Contact Sheet design system, which this site inherits.

## Users

Creators who film themselves (YouTubers, streamers, podcasters, course makers) and need stills and reaction GIFs from their own footage: thumbnail poses, expression shots, captioned reaction GIFs. They have a recorded video and want the good moments out of it quickly. The first real user is Michael LaRoy (Statamic developer and YouTuber), who uses it for his channel thumbnails and Slack reaction GIFs.

## Product Purpose

FrameGrab turns a video into its best still moments. It finds every held pose or expression, keeps the sharpest frame of each, ranks the strongest ones, and exports full-resolution stills or captioned animated GIFs. Success is going from "I have a 4-minute pose video" to "I have the thumbnail shot and a reaction pack" in a couple of minutes, without scrubbing.

## Positioning

- It finds the moments for you: automatic held-moment detection plus on-device "Pick Best" (face quality, aesthetics, gestures, near-duplicate removal) means you never scrub a timeline frame by frame.
- Private and on-device: Apple frameworks only, no uploads, no account, no API costs.
- Agent-friendly: a built-in MCP server lets an AI assistant (e.g. Claude) analyse a video, look at stills and export picks from a plain-language request, sharing the same projects as the app.

## Operating Context

Used after a recording session: drop a video (often a few minutes, 1080p or 4K), review the detected stills, fine-tune a frame, pick, export, or make a GIF for Slack, social posts or a thumbnail workflow. Projects persist so a video can be revisited. Often run alongside video editors and design tools (Figma, Canva, Final Cut/iMovie).

## Capabilities and Constraints

- Projects library (one per video, saved analysis, reopen without re-decoding; "Video missing: Locate…").
- Stills detection with a sensitivity control and advanced settings (motion threshold, drift, minimum hold).
- Pick Best (Vision scoring with gesture tags such as thumbs-up, arms crossed, hands on head).
- Frame-accurate preview with a per-frame sharpness view and "find sharpest nearby".
- Video player with still markers and "Grab This Frame".
- Animated GIF maker: range, quality presets (Compact/Balanced/Crisp), frame (original, 1:1, 4:3, 16:9), boomerang, caption with emoji, auto reaction labels, kept under ~5 MB.
- Export stills as PNG/JPEG plus an optional contact sheet.
- Undecided: pricing, distribution (App Store vs direct), name finality, light mode.

## Brand Commitments

Name: FrameGrab (working name). Michael wants the whole interface to be a considered, designed instrument at the level of Screen Studio, not a window of stock macOS chrome with touches added. No other binding visual commitments; directions are being explored fresh.

## Evidence on Hand

Test footage: Michael's pose video (~3:52, 1080p). No testimonials, user counts, pricing or press exist; do not invent any.

## Product Principles

1. The moments come to you: surface the best frames first; scrubbing is the fallback, not the workflow.
2. The picture is the hero: stills and previews get the space; controls stay compact and close to what they affect.
3. One considered instrument: every screen shares one designed system; no default controls left showing.
4. Fast hands: everything reachable by keyboard; common actions one step away.
5. Private by default: nothing leaves the Mac unless the user exports it.

## Accessibility & Inclusion

Full keyboard operation and VoiceOver labels are required and must survive the redesign (grid navigation, preview frame stepping, menus and shortcuts). Respect Reduce Motion and system sound settings.
