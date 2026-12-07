# Frontend Improvement Roadmap

## Reporting status

This roadmap documents findings from a repository-level frontend audit. Confirmed findings are directly supported by source or build output. Potential opportunities require targeted visual, runtime, or content verification. Unverified findings are not stated as defects.

The scope is public-facing frontend quality only. This roadmap does not implement the work listed below.

## Confirmed issues

### SEO-001

1. Issue ID: SEO-001
2. Priority: High
3. Exact file path: `src/app/layout.js`
4. Relevant line numbers: 23-26
5. Existing problem: The website has only a generic root title and description.
6. Existing code excerpt:
```js
title: "Studio Remot",
description: "Creativity Has No Borders",
```
7. Why it is a problem: Most static public pages lack page-specific metadata, Open Graph metadata, canonical URL configuration, or likely search-targeted descriptions.
8. Recommended improvement: Define metadata per route and centralize shared metadata defaults, canonical behavior, and Open Graph defaults.
9. Applicable principles: DRY, centralized configuration, separation of concerns.
10. Files affected: Public route layout/page files and relevant shared metadata config.
11. Action: Centralize shared values and refactor route metadata.
12. Regression risk: Incorrect canonicals or titles could affect indexing.
13. Acceptance criteria: Every public route has unique title and description; canonical and Open Graph data validate.
14. Dependencies: URL inventory and brand naming confirmation.

### SEO-002

1. Issue ID: SEO-002
2. Priority: High
3. Exact file path: `src/app/` public route tree
4. Relevant line numbers: Route inventory only
5. Existing problem: No `sitemap.js`, `sitemap.ts`, `robots.js`, or `robots.ts` file was found.
6. Existing code excerpt: N/A
7. Why it is a problem: Search engines do not receive an application-generated sitemap or explicit crawler policy from Next.js conventions.
8. Recommended improvement: Add public sitemap and robots routes with environment-aware host configuration.
9. Applicable principles: KISS, configuration centralization.
10. Files affected: `src/app/sitemap.js`, `src/app/robots.js`, and possibly host config.
11. Action: Add and test.
12. Regression risk: Blocking a route or publishing staging URLs could harm indexing.
13. Acceptance criteria: `/sitemap.xml` and `/robots.txt` return valid production URLs and robots policy.
14. Dependencies: Confirm production domain and indexability policy.

### PERF-001

1. Issue ID: PERF-001
2. Priority: Medium
3. Exact file path: `src/components/website/layout/Navbar.jsx`
4. Relevant line numbers: 1-17
5. Existing problem: The entire Navbar is a client component and dynamically imports the Mega Menu and Mobile Menu.
6. Existing code excerpt: `dynamic(() => import("./ServicesMegaMenu")...)`
7. Why it is a problem: Dynamic imports and client state are appropriate for interaction, but they should be verified against actual bundle and loading behavior.
8. Recommended improvement: Keep static navigation server-rendered where possible and isolate only stateful menu controls.
9. Applicable principles: SOLID boundaries, performance, minimal client JavaScript.
10. Files affected: Navbar, MobileMenu, ServicesMegaMenu, website layout.
11. Action: Potential refactor after runtime bundle inspection.
12. Regression risk: Navigation and Mega Menu behavior could regress if the strict scope is not preserved.
13. Acceptance criteria: Navigation remains keyboard-operable and bundle analysis shows no avoidable JavaScript duplication.
14. Dependencies: Bundle analysis and Mega Menu behavior freeze.

### UX-001

1. Issue ID: UX-001
2. Priority: High
3. Exact file path: `src/components/website/layout/ServicesMegaMenu.jsx`
4. Relevant line numbers: 104 onward
5. Existing problem: Public search input markup exists inside the Mega Menu and was outside this forms refactor scope.
6. Existing code excerpt: `<input` in the Mega Menu
7. Why it is a problem: Its runtime behavior and validation may need separate audit, but changing it could violate scope.
8. Recommended improvement: Review in a later dedicated Mega Menu phase without changing current search behavior.
9. Applicable principles: YAGNI, strict scope.
10. Files affected: Mega Menu only.
11. Action: Retain.
12. Regression risk: Search or menu behavior could break.
13. Acceptance criteria: Existing search behavior remains unchanged and separately audited.
14. Dependencies: User explicitly authorizes Mega Menu review.

### CLEAN-001

1. Issue ID: CLEAN-001
2. Priority: Medium
3. Exact file path: `src/config/shared/shared.js`
4. Relevant line numbers: 44-84
5. Existing problem: Contact and newsletter configuration mixes content and form metadata.
6. Existing code excerpt: `CONTACT.fields` and `NEWSLETTER.form`
7. Why it is a problem: It may be convenient for static content, but form behavior and copy are coupled with presentation configuration.
8. Recommended improvement: Keep marketing copy centralized, but move reusable field schemas to a dedicated form configuration module.
9. Applicable principles: Separation of concerns, DRY.
10. Files affected: Shared config, ContactForm, and tests.
11. Action: Centralize only after form behavior stabilizes.
12. Regression risk: Field names or labels could change accidentally.
13. Acceptance criteria: Payload field names remain unchanged and contact UI still renders.
14. Dependencies: Phase 2 shared UI work.

### CLEAN-002

1. Issue ID: CLEAN-002
2. Priority: Medium
3. Exact file path: `src/components/website/` and `src/components/shared-ui/`
4. Relevant line numbers: Repository-wide
5. Existing problem: Buttons and UI primitives need consistency verification across duplicate implementations.
6. Existing code excerpt: Multiple button elements in public components
7. Why it is a problem: Styling and interaction patterns may diverge, and some public buttons are currently implemented separately.
8. Recommended improvement: Audit shared button coverage, but do not rewrite or break the existing shared `Button` component.
9. Applicable principles: DRY, KISS, accessibility.
10. Files affected: Public UI components and shared UI primitives.
11. Action: Centralize confirmed repeated primitives only.
12. Regression risk: Visual regressions or changed link semantics.
13. Acceptance criteria: Existing design is preserved and shared control semantics remain correct.
14. Dependencies: Component inventory and design token audit.

## Potential improvement opportunities

### ARCH-001

- Priority: Medium
- Area: Architecture and folders
- Evidence: Public components are split across `shared`, `sections`, `ui`, and `layout`, which may include both reusable and route-specific components.
- Recommendation: Inventory components and reclassify them by scope. Do not infer that intentionally different UI is duplication.
- Risk: Moving files could break aliases or route ownership.
- Dependencies: Stable import conventions and route audit.

### PERF-002

- Priority: Medium
- Area: Frontend performance
- Evidence: The public tree uses many client components and Next.js `Image`, animation, and dynamic-import patterns. Runtime bundle measurements have not been run.
- Recommendation: Run production bundle and Lighthouse-style measurements before optimization. Split client boundaries only where browser interactivity is proven.
- Risk: Premature splitting could increase complexity or hurt navigation.

### A11Y-001

- Priority: High
- Area: Accessibility
- Evidence: Popup focus trapping/restoration and all modal controls need browser-level keyboard testing.
- Recommendation: Add focus management, Escape behavior verification, focus-visible checks, and reduced-motion handling.
- Risk: Modal changes can trap or lose focus.
- Dependencies: Confirm modal instances and design behavior.

### A11Y-002

- Priority: High
- Area: Accessibility
- Evidence: Tailwind breakpoint and overflow behavior require responsive viewport verification.
- Recommendation: Test 320 px through desktop widths, keyboard navigation, touch targets, text zoom, and horizontal overflow.
- Risk: Layout fixes could alter visual design.

### ASSET-001

- Priority: Medium
- Area: Assets
- Evidence: Public components reference a large set of remote config and local image paths, but all image links were not runtime-tested.
- Recommendation: Crawl production routes and verify HTTP responses, dimensions, Next.js image configuration, and meaningful alt text.
- Risk: Removing an asset still used dynamically could cause broken layouts.

### LINK-001

- Priority: High
- Area: Links and routes
- Evidence: Static route and navigation configuration exist, but external URLs and internal link targets have not been exhaustively crawled.
- Recommendation: Build-link crawl and verify `/`, `/about`, `/portfolio`, `/pricing`, `/services`, `/contact`, `/blog`, dynamic service slugs, and external links.
- Risk: Redirect chains or false positives from staging/authenticated routes.

### SEO-003

- Priority: Medium
- Area: Technical SEO
- Evidence: Dynamic services and blog posts have metadata hooks, but schema, headings, image alt text, canonical coverage, and sitemap coverage are not fully verified.
- Recommendation: Complete route-by-route metadata, semantic heading, structured data, internal-link, and image-audit pass.
- Risk: Incorrect structured data or heading hierarchy could hurt SEO.

### CONTENT-001

- Priority: Low
- Area: Content quality
- Evidence: Copy uses mixed uppercase styles and some potentially informal wording, but no confirmed spelling or grammar defect was exhaustively validated.
- Recommendation: Perform a route-by-route copy review and provide exact existing/replacement text in the next audit pass.
- Risk: Marketing copy changes could alter brand voice.

## Unverified findings

- No claim is made that a public route is currently broken until it is HTTP-crawled.
- No claim is made that an external URL is invalid until its response is checked.
- No claim is made that a component is unused until imports and dynamic exports are analyzed.
- No claim is made that Tailwind classes are duplicated solely because they look similar; intentional design variants need separate review.
- No claim is made that a layout has overflow until it is checked at target viewports.
- No claim is made that content contains a spelling or grammar defect until a human or deterministic copy pass confirms it.

## Roadmap phases

### Phase 1: Public-facing forms refactoring and verification

Status: In scope and completed for implementation.

Tasks:

- [x] Centralize form submission payload handling.
- [x] Prevent reload and collect complete field data.
- [x] Add required-field validation.
- [x] Remove unavailable API and fake success behavior.
- [x] Log payloads only in development.
- [ ] Run manual browser verification with dummy data.

Can proceed independently: no.

### Phase 2: Shared UI components and design consistency

- [ ] Inventory public buttons, fields, headings, cards, containers, modals, loading/error/empty states.
- [ ] Centralize only repeated primitives with demonstrated behavior and style overlap.
- [ ] Preserve existing shared `Button`.
- [ ] Define documented design tokens for repeated colors, typography, and spacing.

Independent: yes, after form field API stabilizes.

### Phase 3: Folder structure and configuration

- [ ] Classify public components as reusable, route-specific, or layout-specific.
- [ ] Normalize file naming and configuration ownership.
- [ ] Correct confirmed misplaced files and imports.
- [ ] Review Server/Client Component boundaries.

Prerequisite: Phase 2 inventory.

### Phase 4: Dead code and duplication cleanup

- [ ] Verify unused components, hooks, exports, imports, dependencies, and duplicated layouts.
- [ ] Remove only confirmed dead code.
- [ ] Consolidate confirmed repeated implementations.

Prerequisite: Phases 2-3.

### Phase 5: Missing functionality, links, and assets

- [ ] Crawl internal and external links.
- [ ] Add or repair missing routes.
- [ ] Replace placeholder links and verify assets.
- [ ] Remove or replace nonfunctional public controls.

Independent: mostly yes.

### Phase 6: Accessibility and responsive design

- [ ] Add modal focus restoration and trapping where appropriate.
- [ ] Complete keyboard, touch, text zoom, focus, overflow, and reduced-motion testing.
- [ ] Verify mobile, tablet, and desktop layouts.

Prerequisite: Shared UI inventory.

### Phase 7: Spelling, grammar, and content

- [ ] Review public route copy.
- [ ] Standardize brand naming and terminology.
- [ ] Replace confirmed placeholder text.
- [ ] Record exact old and corrected text.

Independent: yes, but coordinate copy with metadata.

### Phase 8: Technical SEO

- [ ] Page-specific metadata and canonicals.
- [ ] Open Graph and structured data.
- [ ] Heading hierarchy and semantic HTML.
- [ ] Sitemap and robots.
- [ ] Image alt audit and internal linking.

Prerequisite: route inventory and final URL set.

### Phase 9: Performance

- [ ] Measure bundle, image, font, layout shift, and re-render behavior.
- [ ] Remove unnecessary Client Components.
- [ ] Optimize loading and animation cost.
- [ ] Consolidate dependencies where duplication is proven.

Prerequisite: bundle baseline.

### Phase 10: Production build and regression testing

- [ ] Run production build and lint.
- [ ] Test public routes and form validation at representative viewports.
- [ ] Test keyboard and popup behavior.
- [ ] Verify no PII or credentials appear in logs/bundles.

Prerequisite: implementation phases.

### Phase 11: Backend form integration

- [ ] Design centralized server-side email delivery.
- [ ] Add validation, spam protection, authorization, and credential configuration.
- [ ] Integrate approved provider only.
- [ ] Add explicit success/error states without exposing sensitive details.

Prerequisite: Phase 10 and separate backend security scope.

## Existing practices to preserve

- Existing public route structure and Next.js App Router boundaries.
- Existing shared `Button` component behavior and styling.
- Existing Mega Menu and search functionality; do not modify or infer defects in this task.
- Existing Next.js `Image` usage and static/dynamic route patterns.
- Existing central configuration modules for site copy and navigation.
- Existing service and blog metadata generation patterns where they are functional.
- Existing local fonts and `font-display: swap` behavior.
- Existing popup animation and visual design; only focus and submission behavior should be considered later.

## Independent and dependent task summary

Independent work:

- Link crawl
- Asset inventory
- Copy review
- Initial bundle and performance measurements
- Shared UI inventory
- Sitemap/robots planning

Must precede related work:

- Route inventory and URL confirmation before canonical metadata and sitemap.
- Shared UI inventory before design centralization.
- Component inventory before dead-code cleanup.
- Form payload approval before backend integration.
- Production build baseline before final regression test.
