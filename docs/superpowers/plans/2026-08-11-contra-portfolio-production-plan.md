# Contra Portfolio Production Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce and package Contra-ready branding, 4:3 cover art, product visuals, verified links, and Work-post copy for 12 flagship products, then publish directly only if an authenticated Contra-capable path is available.

**Architecture:** Treat each product as an independent evidence bundle inside one shared Contra presentation system. First verify live/repository sources, then capture public interfaces where possible, generate faithful branded renders where capture is unavailable, write the final Contra copy from verified evidence, and package assets with provenance and destination links.

**Tech Stack:** GitHub evidence, browser capture where reachable, image generation/design tooling, PNG/JPG assets, Markdown publication manifest.

## Global Constraints
- Primary covers are 4:3.
- Hybrid branding: distinct product identities inside one shared Contra presentation shell.
- Real screenshots are preferred over generated dashboards when a current public product is reachable.
- Never invent customers, traction, revenue, reviews, metrics, or deployment status.
- Generated product visualizations must not be represented as live screenshots.
- Use only verified public URLs as public live-site links.
- Private/authentication-gated URLs must be labeled private.
- Repository links are acceptable when no verified public site exists.

---

### Task 1: Build the evidence and destination manifest

**Files:**
- Create: `contra/2026-08-11/manifest.md`

**Interfaces:**
- Consumes: approved 12-product scope and GitHub/library evidence.
- Produces: one row per product with canonical name, current product definition, public URL, repository URL, screenshot eligibility, and provenance classification.

- [ ] **Step 1:** Resolve each product to its strongest current repository/document source.
- [ ] **Step 2:** Verify every candidate public URL with a live browser request.
- [ ] **Step 3:** Classify each product visual source as `REAL_PUBLIC_CAPTURE`, `PRIVATE_OR_GATED`, `REPOSITORY_ONLY`, or `GENERATED_PRODUCT_RENDER`.
- [ ] **Step 4:** Record contradictions between old mockups and current product definitions and choose the current verified definition.
- [ ] **Step 5:** Commit the manifest.

### Task 2: Capture real public product interfaces

**Files:**
- Create: `contra/2026-08-11/screenshots/<product>-dashboard.png` for each reachable product.

**Interfaces:**
- Consumes: Task 1 verified public URLs.
- Produces: browser-native screenshots with source URL and capture provenance.

- [ ] **Step 1:** Open each eligible public URL in a clean browser session.
- [ ] **Step 2:** Navigate to the strongest dashboard/product surface without changing application data.
- [ ] **Step 3:** Capture a clean viewport or full-page screenshot depending on which best communicates the product.
- [ ] **Step 4:** Record the exact captured URL in the manifest.
- [ ] **Step 5:** Reject screenshots that show broken deployments, stale shells, auth interstitials, or misleading mock data without context.

### Task 3: Produce branded 4:3 covers and fallback product renders

**Files:**
- Create: `contra/2026-08-11/covers/<product>-contra-cover-4x3.png`
- Create as needed: `contra/2026-08-11/renders/<product>-product-render-4x3.png`

**Interfaces:**
- Consumes: Task 1 evidence and Task 2 screenshots.
- Produces: 12 cohesive Contra hero images plus faithful fallback renders where no real public screenshot exists.

- [ ] **Step 1:** Apply the shared Contra shell: product mark, one-line value proposition, dominant product visual, compact capability footer.
- [ ] **Step 2:** Apply each product's approved individual palette and visual language.
- [ ] **Step 3:** Use the real screenshot as the dominant visual when Task 2 produced one.
- [ ] **Step 4:** Otherwise create a faithful product visualization based only on verified structure/capabilities.
- [ ] **Step 5:** Ensure every export is 4:3 and readable at Contra-card size.
- [ ] **Step 6:** Visually review all 12 side by side for cohesion without brand sameness.

### Task 4: Finalize 12 Contra Work posts

**Files:**
- Create: `contra/2026-08-11/posts/<product>.md`

**Interfaces:**
- Consumes: product evidence, verified links, and completed visual assets.
- Produces: publish-ready Contra Work post copy for each product.

- [ ] **Step 1:** Use a concise title that names the product and outcome.
- [ ] **Step 2:** Describe the user problem, what was built, and the user's role without unsupported claims.
- [ ] **Step 3:** Include a compact capability/stack line where relevant.
- [ ] **Step 4:** Include the strongest verified site or repository link.
- [ ] **Step 5:** Reference the correct cover and screenshot/render asset.
- [ ] **Step 6:** Review all 12 posts for repetitive phrasing and differentiate the product story.

### Task 5: Assemble the Contra publication package

**Files:**
- Create: `contra/2026-08-11/README.md`
- Create: `contra/2026-08-11/publication-checklist.md`

**Interfaces:**
- Consumes: Tasks 1-4.
- Produces: one upload-ready publication package with order, filenames, copy, links, and provenance.

- [ ] **Step 1:** Order posts: Tradewind, HostGraph, RenewalLens, PhotoBeam, OpportunityOS, Aetheria, BuildGraph, BeyondMythos, MoviesRule, The Narrows, Temporal Drift, Poly Pipeline.
- [ ] **Step 2:** Link each post to its cover, product visual, and verified destination.
- [ ] **Step 3:** Mark any product with no public endpoint as repository-only or visual-only rather than inventing a site.
- [ ] **Step 4:** Verify that no generated render is labeled as a live dashboard screenshot.
- [ ] **Step 5:** Commit the complete package.

### Task 6: Publish to Contra if the external gate is available

**Files:**
- Modify: `contra/2026-08-11/publication-checklist.md`

**Interfaces:**
- Consumes: complete publication package and an authenticated Contra-capable integration/browser session.
- Produces: published Contra Work entries or a precise external-gate report.

- [ ] **Step 1:** Check for a connected Contra integration or authenticated browser session.
- [ ] **Step 2:** If available, create each Work entry using the approved ordering, exact copy, cover, supporting image, and verified link.
- [ ] **Step 3:** Save each resulting Contra URL in the publication checklist.
- [ ] **Step 4:** If unavailable, do not claim publication; mark `BLOCKED_EXTERNAL_AUTH` and leave every asset upload-ready.
- [ ] **Step 5:** Re-open each published Work page and verify image, copy, and outbound link before reporting success.