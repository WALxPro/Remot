# 01 - Project Folder Structure and Naming Convention Audit

## Executive Summary

This was a read-only Phase 1 audit of the Next.js project structure, naming, placement, and architectural boundaries. No application source file was moved, renamed, deleted, or modified.

The project is generally coherent: App Router routes are placed in the correct `src/app` groups, feature sections are separated by page/domain, API handlers are thin, and server modules use controller/service/repository separation. The main concerns are naming consistency, feature-specific components placed in generic folders, one empty hook, one generic utility duplicating blog slug logic, root-level test artifacts, and a missing service registry entry for a real service config file.

## Scope and Method

- Reviewed project-owned source and configuration under `src/`.
- Reviewed the root scripts, configuration, documentation, migration files, public stylesheet, and public asset references.
- Excluded `node_modules`, `.next`, `.git`, and build output.
- Did not inspect secret values in `.env.local` or `.env.migration`.
- Did not audit SEO, security, UI quality, performance, or business behavior.

## Current Technology Structure

- Next.js 16 App Router
- React 19
- JavaScript/JSX
- Tailwind CSS 4
- PostgreSQL/`pg`
- Zod
- TanStack React Query
- TinyMCE
- Cloudinary

## Current Project Folder Structure

```text
remot/
├── 01_FOLDER_STRUCTURE_AUDIT.md
├── AGENTS.md
├── README.md
├── package.json
├── package-lock.json
├── next.config.mjs
├── jsconfig.json
├── eslint.config.mjs
├── blog-api-test.mjs
├── cloudinary-test.mjs
├── blog-test-results.json
├── blog-test-results.md
├── .env.example
├── .env.local
├── .env.migration
├── .gitignore
├── public/
│   ├── images/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── portfolio/
│   │   ├── pricing/
│   │   ├── service/
│   │   └── shared/
│   └── styles/
│       └── blog-content.css
└── src/
    ├── app/
    │   ├── layout.js
    │   ├── globals.css
    │   ├── favicon.ico
    │   ├── fonts/
    │   ├── (website)/
    │   ├── admin/
    │   │   ├── (auth)/login/
    │   │   └── (dashboard)/
    │   └── api/
    ├── components/
    │   ├── admins/
    │   ├── layout/
    │   ├── providers/
    │   ├── sections/
    │   ├── shared/
    │   └── ui/
    ├── config/
    │   ├── about/
    │   ├── admin/
    │   ├── blog/
    │   ├── contact/
    │   ├── home/
    │   ├── portfolio/
    │   ├── pricing/
    │   ├── service/
    │   ├── service-detail/
    │   └── shared/
    ├── hooks/
    ├── lib/
    │   ├── api/
    │   └── validation/
    ├── server/
    │   ├── config/
    │   ├── db/
    │   │   └── migrations/
    │   ├── modules/
    │   │   ├── auth/
    │   │   ├── blog/
    │   │   └── upload/
    │   └── utils/
    └── utils/
        └── blogs.js
```

## Identified Architecture Issues

### Confirmed

1. `src/components/admins` uses a plural parent name while the public route, layout, and feature concept use singular `admin`.
2. `src/components/sections/service` represents `/services` but has the singular folder name `service`.
3. `src/components/ui` contains feature-specific forms/popups: `ContactPopup.jsx`, `ContactPopupButton.jsx`, `GetStartedForm.jsx`, and `PricingPackageForm.jsx`.
4. `src/hooks` mixes shared UI hooks with admin-feature hooks.
5. `useBlogQueries.js` also exports blog mutation hooks, but the filename describes only queries.
6. `src/hooks/useBlogs.js` is empty and unreferenced.
7. `src/utils/blogs.js` is blog-feature-specific and duplicates slug responsibilities in `src/server/modules/blog/blog.service.js`.
8. `src/server/modules/auth/auth.schema.js` is imported by a client component, although it is physically placed in the server module.
9. The central service registry omits `src/config/service-detail/sub-services/book-Design-publishing/kdp-publishing-formatting.js`.
10. The folders `animation-2D-3D` and `book-Design-publishing` use mixed-case names, unlike all other config folders.
11. Test scripts and generated test reports are at the repository root without a `tests/` or `scripts/` package context.
12. `README.md` is the unmodified create-next-app README and refers to `app/page.js`, while the project source is under `src/app`.

### Not Recommended

- No extra feature abstraction folders are needed merely to reflect the current scale.
- `main-services` versus `sub-services` is useful for static content organization and does not create a runtime route hierarchy.
- `src/lib/api` should remain separate from `src/server/modules`; both are client and server boundaries.
- `public/styles` is appropriate for the dynamically loaded public blog stylesheet.

## Folder Naming Issues

- **Mixed-case config folders:** `sub-services/animation-2D-3D` and `sub-services/book-Design-publishing` should become lowercase kebab-case: `animation-2d-3d` and `book-design-publishing`.
- **Plural/singular drift:** `admins` should align with `admin`; `service` should align with `services`.
- **Camel-case asset names:** `aboutLeft.webp` and `aboutRight.webp` differ from the dominant kebab-case asset convention.
- **Typo-like asset name:** `approch-1.webp`, `approch-2.webp`, and `approch-3.webp` appear to use “approch” rather than “approach”.
- **Dot suffix:** `home.constant.js` is a valid data module name, but it is the only dot-suffixed filename in `src/config`; a simple `home-content.js` or `home.constants.js` convention would be clearer.

## File Naming Issues

- `Pagination.js` contains a React/JSX component and is the only component file in its inspected batch using `.js` instead of `.jsx`.
- `useBlogQueries.js` has query and mutation responsibilities.
- `MOCK_BLOGS` in `src/config/admin/blogs.js` is explicitly fixture-style static data, not application configuration.
- `BLOG_POSTS` in `src/config/blog/blog.js` has no external reference and is potentially a stale fixture.
- `KDP` and `e-Commerce` names follow understandable content conventions, but parent folder names must not carry display-title capitalization.
- Component basenames are consistently PascalCase and mandatory Next.js App Router filenames remain correctly named.

## Incorrect File Placements

| Current Path | Assessment | Recommended Phase 1 Treatment |
|---|---|---|
| `src/components/admins/` | Clear but inconsistent with singular route/domain vocabulary | `src/components/admin/` |
| `src/components/sections/service/` | Landing-page feature folder under singular name | `src/components/sections/services/` |
| `src/components/ui/ContactPopup.jsx` | Feature-specific popup, not generic primitive | Co-locate under a contact/popup feature folder or keep only if no migration is otherwise justified |
| `src/components/ui/PricingPackageForm.jsx` | Pricing-specific form | `src/components/sections/pricing/PricingPackageForm.jsx` |
| `src/components/ui/GetStartedForm.jsx` | Lead-form feature tied to a service hero composition | Co-locate with `HeroWithForm` or contact feature |
| `src/hooks/useAuth.js`, `useBlogQueries.js` | Feature-specific hooks in root hooks folder | `src/features/admin/hooks/` only if feature folders are adopted; otherwise add `src/hooks/admin/` |
| `src/utils/blogs.js` | Blog-specific slug helper in generic utils | `src/lib/blog.js` or a blog feature utility |
| `src/server/modules/auth/auth.schema.js` | Shared by client and server | Move only to `src/lib/validation/auth.js` if client import is retained |
| `blog-api-test.mjs`, `cloudinary-test.mjs` | QA scripts at repository root | `scripts/tests/` or `tests/` with package scripts |
| `blog-test-results.*` | Generated test output at root | `test-results/` or keep out of source control |

## Redundant and Empty Items

- `src/hooks/useBlogs.js`: confirmed empty and unreferenced.
- `src/components/ui/AnimatedMarquee.jsx`: no project-source import/reference was found; removal requires external/dynamic reference verification.
- `src/config/admin/blogs.js`: `MOCK_BLOGS` appears fixture-like and has no external references.
- `src/config/blog/blog.js`: `BLOG_POSTS` has no external reference.
- No empty directories were confirmed.
- No duplicate component or folder hierarchy was found for the main website/admin/service split.

## Recommended Folder Structure

```text
remot/
├── scripts/
│   └── tests/
│       ├── blog-api-test.mjs
│       └── cloudinary-test.mjs
├── test-results/
│   ├── blog-test-results.json
│   └── blog-test-results.md
├── public/
│   ├── images/
│   └── styles/
└── src/
    ├── app/
    │   ├── (website)/
    │   ├── admin/
    │   │   ├── (auth)/
    │   │   └── (dashboard)/
    │   └── api/
    ├── components/
    │   ├── admin/
    │   ├── layout/
    │   ├── providers/
    │   ├── sections/
    │   │   ├── about/
    │   │   ├── blog/
    │   │   ├── contact/
    │   │   ├── home/
    │   │   ├── portfolio/
    │   │   ├── pricing/
    │   │   ├── services/
    │   │   └── service-detail/
    │   ├── shared/
    │   └── ui/
    ├── config/
    │   └── service-detail/
    │       ├── main-services/
    │       └── sub-services/
    │           ├── 2d-3d-animation/
    │           ├── ai-development/
    │           └── book-design-publishing/
    ├── hooks/
    │   ├── shared/
    │   └── admin/
    ├── lib/
    │   ├── api/
    │   ├── blog/
    │   └── validation/
    └── server/
        ├── config/
        ├── db/
        ├── modules/
        └── utils/
```

This is a moderate migration, not a rewrite. The low-risk core is folder-case normalization, hook/feature placement, and test artifact organization. Only the `admins`, `service`, config-folder, and test-script moves require import/path updates.

## Complete Migration Mapping

| Current Path | Recommended Path | Action | Reason | Affected Imports | Risk | Priority |
|---|---|---|---|---|---|---|
| `src/components/admins/` | `src/components/admin/` | Rename folder | Singular consistency with route and feature | Every `@/components/admin/*` import | Medium | P1 |
| `src/components/sections/service/` | `src/components/sections/services/` | Rename folder | Align with `/services` route and display name | Service-page and route imports | Medium | P1 |
| `src/components/admins/ui/Pagination.js` | `src/components/admin/ui/Pagination.jsx` | Rename/relocate | Consistent JSX extension and singular admin folder | Admin blog list imports | Low | P2 |
| `src/components/ui/PricingPackageForm.jsx` | `src/components/sections/pricing/PricingPackageForm.jsx` | Relocate | Feature-specific rather than generic UI | Pricing section imports | Low | P2 |
| `src/components/ui/ContactPopup.jsx` | `src/features/contact/components/ContactPopup.jsx` or feature folder | Relocate optional | Keeps popup state/UI together | Provider and CTA imports | Medium | P3 |
| `src/components/ui/ContactPopupButton.jsx` | Contact feature folder | Relocate optional | Feature coupling | Home/navigation imports | Medium | P3 |
| `src/components/ui/GetStartedForm.jsx` | Co-locate with `HeroWithForm` or contact feature | Relocate optional | Feature-specific lead form | Shared hero usages | Medium | P3 |
| `src/hooks/useAuth.js` | `src/hooks/admin/useAuth.js` or admin feature hook folder | Relocate optional | Separates admin behavior | Admin login/header imports | Medium | P3 |
| `src/hooks/useBlogQueries.js` | `src/hooks/admin/useBlogQueries.js`; split mutation exports if needed | Relocate/split | Feature and responsibility clarity | Admin blog imports | Medium | P3 |
| `src/hooks/useBlogs.js` | Remove | Remove after reference verification | Empty and unreferenced | None confirmed | Low | P2 |
| `src/utils/blogs.js` | `src/lib/blogs.js` or blog feature utility | Relocate | Generic folder currently contains blog-only logic | `BlogForm.jsx` | Low | P2 |
| `src/server/modules/auth/auth.schema.js` | `src/lib/validation/auth.js` | Relocate optional | Shared client/server validation should not live under server-only modules | Admin login form and auth service | Medium | P2 |
| `src/config/service-detail/sub-services/animation-2D-3D/` | `.../animation-2d-3d/` | Rename folder | Lowercase kebab-case and case-sensitive deployment safety | Central registry and 6 sub-service imports | High | P1 |
| `src/config/service-detail/sub-services/book-Design-publishing/` | `.../book-design-publishing/` | Rename folder | Lowercase kebab-case and case-sensitive deployment safety | Central registry and 5 sub-service imports | High | P1 |
| `src/config/service-detail/sub-services/.../kdp-publishing-formatting.js` | Keep; add import/export in `index.js` | Register | Config exists but central lookup cannot find it | `src/config/service-detail/index.js`, route lookup | Medium | P1 |
| `public/images/home/aboutLeft.webp` | `public/images/home/about-left.webp` | Optional rename | Kebab-case asset consistency | Home config/CSS references | Low | P3 |
| `public/images/home/aboutRight.webp` | `public/images/home/about-right.webp` | Optional rename | Kebab-case asset consistency | Home config references | Low | P3 |
| `public/images/about/approch-*.webp` | `approach-*.webp` | Rename after reference update | Correct apparent spelling | About config/importing styles | Low | P3 |
| `blog-api-test.mjs` | `scripts/tests/blog-api-test.mjs` | Relocate | Root test scripts need clear role | Package scripts or test docs | Low | P2 |
| `cloudinary-test.mjs` | `scripts/tests/cloudinary-test.mjs` | Relocate | Root test scripts need clear role | Package scripts or test docs | Low | P2 |
| `blog-test-results.json` | `test-results/blog-test-results.json` | Relocate | Generated output is not source | Script output path | Low | P3 |
| `blog-test-results.md` | `test-results/blog-test-results.md` | Relocate | Generated output is not source | Script output path | Low | P3 |
| `src/config/admin/blogs.js` | `tests/fixtures/admin-blogs.js` only if fixture remains used | Optional relocation | Separates fixture/static test data | None confirmed | Low | P3 |
| `src/config/blog/blog.js` | Split active hero data and remove unused `BLOG_POSTS` | Optional cleanup | Avoids stale static post data | Blog hero imports | Low | P3 |
| `README.md` | Replace with project-specific setup documentation | Rewrite | Current boilerplate path is wrong | New developers | Low | P2 |

## Naming Convention Standards

| Area | Convention | Project Example |
|---|---|---|
| React components | PascalCase `.jsx` | `BlogCard.jsx`, `AdminHeader.jsx` |
| Mandatory App Router files | Lowercase Next.js convention | `page.js`, `layout.js`, `route.js` |
| Custom hooks | `use*` camelCase `.js` | `useCarousel.js`, `useAuth.js` |
| Feature hook files | Place under feature hook folder and retain `use*` name | `hooks/admin/useBlogQueries.js` |
| Utility functions | Named exports, camelCase file when feature-neutral | `getClientIp`, `sanitizeBlogContent` |
| Utility files | Feature name when feature-specific; generic only for reused helpers | `src/lib/blogs.js` preferred over `src/utils/blogs.js` |
| Feature folders | Lowercase singular for a route/domain | `admin`, `blog`, `pricing`, `services` |
| Subfeature folders | Lowercase kebab-case | `service-detail/sub-services/book-design-publishing` |
| Configuration files | Lowercase kebab-case or domain-based camel naming consistently | `navigation.js`, `portfolio.js` |
| Static content files | Domain name with no `.constant` suffix unless a constant module is the actual responsibility | `home.js`, `shared.js` |
| API routes | Next.js folder and `route.js` conventions | `api/blogs/[slug]/route.js` |
| Backend controllers | Module-specific `.controller.js` | `blog.controller.js` |
| Backend services | Module-specific `.service.js` | `blog.service.js` |
| Backend repositories | Module-specific `.repository.js` | `blog.repository.js` |
| Validation schemas | Module-specific `.schema.js` or shared `lib/validation/*.js` | `blog.schema.js`, `lib/validation/blog.js` |
| CSS modules | Match component basename and use `.module.css` | `PortfolioShowcase.module.css` |
| Static assets | Lowercase kebab-case | `portfolio-main-1.webp`, `footer-bg.webp` |
| Test files/scripts | Lowercase kebab-case under `scripts/tests/` or `tests/` | `blog-api-test.mjs` |

## Architectural Boundary Notes

- `src/components/admins` versus `src/components/admin`: currently all imports are internally consistent, but the plural folder is inconsistent with the route and feature name. It can be standardized safely.
- `src/components/ui` versus `src/components/shared`: the broad split is valid. Generic primitives belong in `ui`; reusable page compositions belong in `shared`; feature-specific forms should leave `ui`.
- `src/components/sections/service` versus `src/components/sections/service-detail`: the responsibilities are distinct and correctly separated by landing-page versus dynamic-detail composition.
- `src/utils` versus `src/lib`: `src/lib` holds API and validation concerns; `src/utils/blogs.js` is the only exception and is feature-specific.
- `src/config` versus static content: these files are primarily static content/configuration and are appropriate under `config`, though mock blog arrays could be fixtures.
- `src/hooks` versus feature hooks: the existing hooks are coherent, but admin hooks could be feature-separated as the project grows.
- `src/lib/api` versus `src/server`: the client/server separation is clear and should remain.
- `src/lib/validation` versus server schemas: blog fields are intentionally shared, and server-only schema rules live with the blog module. The auth schema is the notable shared-code placement exception.
- `src/server/modules`: controller/service/repository boundaries are clear and module-focused.
- `src/server/utils`: utilities are server-specific and appropriately separated.
- `public/styles`: appropriate for public runtime loading, but the component-style and global-style distinction is clear.
- Root test scripts: they need a dedicated test/script location and package-script entries.

## Current Folder/Key File Coverage

### App Router coverage

| File Path | Purpose | Naming Correct | Location Correct | Recommendation | Review Status |
|---|---|---|---|---|---|
| `src/app/layout.js` | Root document, fonts, metadata, global CSS | Yes | Yes | Keep | Fully reviewed |
| `src/app/globals.css` | Global Tailwind/theme styles | Yes | Yes | Keep | Fully reviewed |
| `src/app/favicon.ico` | App favicon | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/poppins-regular.woff2` | Poppins 400 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/poppins-medium.woff2` | Poppins 500 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/poppins-semibold.woff2` | Poppins 600 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/poppins-bold.woff2` | Poppins 700 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/sansation-regular.woff2` | Sansation 400 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/fonts/sansation-bold.woff2` | Sansation 700 font asset | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/layout.js` | Public shell/layout | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/page.js` | Home route `/` | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/about/page.js` | About route | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/blog/page.js` | Blog index | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/blog/[slug]/page.js` | Blog detail | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/contact/page.js` | Contact route | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/portfolio/page.js` | Portfolio route | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/pricing/page.js` | Pricing route | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/services/page.js` | Services index | Yes | Yes | Keep | Fully reviewed |
| `src/app/(website)/services/[slug]/page.js` | Dynamic service detail | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/layout.js` | Shared admin layout | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(auth)/login/page.js` | Admin login | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(dashboard)/layout.js` | Dashboard shell and guard | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(dashboard)/page.js` | Dashboard redirect | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(dashboard)/blogs/page.js` | Admin blog list | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(dashboard)/blogs/create/page.js` | Blog creation | Yes | Yes | Keep | Fully reviewed |
| `src/app/admin/(dashboard)/blogs/[slug]/edit/page.js` | Blog editing | Yes | Yes | Keep | Fully reviewed |
| `src/app/api/auth/login/route.js` | Login API | Yes | Yes | Keep | Fully reviewed |
| `src/app/api/auth/logout/route.js` | Logout API | Yes | Yes | Keep | Fully reviewed |
| `src/app/api/blogs/route.js` | Blog collection API | Yes | Yes | Keep | Fully reviewed |
| `src/app/api/blogs/[slug]/route.js` | Blog item API | Yes | Yes | Keep | Fully reviewed |
| `src/app/api/upload/route.js` | Upload API | Yes | Yes | Keep | Fully reviewed |

### Component coverage

| File Path | Purpose | Naming Correct | Location Correct | Recommendation | Review Status |
|---|---|---|---|---|---|
| `src/components/admins/auth/AdminLoginForm.jsx` | Admin login form | Yes | Yes | Keep unless parent admin folder is standardized | Fully reviewed |
| `src/components/admins/blogs/BlogBasicInfo.jsx` | Blog basic fields | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogEditor.jsx` | Rich-text editor wrapper | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogFeaturedImage.jsx` | Featured-image field | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogForm.jsx` | Blog create/edit composition | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogList.jsx` | Admin blog list | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogPublish.jsx` | Publish controls | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogSearch.jsx` | Search/page controls | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogSEO.jsx` | SEO metadata fields | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogStatus.jsx` | Status field | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/BlogTable.jsx` | Blog table | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/blogs/DeleteBlogModal.jsx` | Delete confirmation | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/layout/AdminHeader.jsx` | Admin header | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/layout/AdminSidebar.jsx` | Admin sidebar | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/ui/AdminCard.jsx` | Admin card primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/ui/AdminField.jsx` | Admin form field primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/ui/PageHeader.jsx` | Admin page heading | Yes | Yes | Keep | Fully reviewed |
| `src/components/admins/ui/Pagination.js` | Admin pagination controls | Component name correct; extension not | Yes | Rename to `.jsx` and optionally move with admin folder | Fully reviewed |
| `src/components/layout/Footer.jsx` | Public footer | Yes | Yes | Keep | Fully reviewed |
| `src/components/layout/MobileMenu.jsx` | Mobile navigation | Yes | Yes | Keep | Fully reviewed |
| `src/components/layout/Navbar.jsx` | Public navbar | Yes | Yes | Keep | Fully reviewed |
| `src/components/layout/ServicesMegaMenu.jsx` | Public services menu | Yes | Yes | Keep | Fully reviewed |
| `src/components/providers/AdminQueryProvider.jsx` | TanStack query provider | Yes | Yes | Keep | Fully reviewed |
| `src/components/providers/ContactPopupProvider.jsx` | Popup state/provider | Yes | Yes | Optional contact feature move | Fully reviewed |
| `src/components/sections/about/AboutHero.jsx` | About hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/about/AboutUs.jsx` | About intro | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/about/MissionVision.jsx` | Mission/vision section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/about/OurJourney.jsx` | Journey section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/blog/BlogArticles.jsx` | Blog listing | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/blog/BlogCard.jsx` | Public blog card | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/blog/BlogContent.jsx` | Article content | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/blog/BlogDetailHero.jsx` | Article heading/header | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/blog/BlogHero.jsx` | Blog index hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/contact/ContactHero.jsx` | Contact hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/ClientsSection.jsx` | Client marquee | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/CreativeSection.jsx` | Home creative section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/HomeAbout.jsx` | Home about section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/HomeHero.jsx` | Home hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/HomePricingSection.jsx` | Home pricing composition | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/HomeServices.jsx` | Home services composition | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/PortfolioShowcase.jsx` | Home portfolio carousel | Yes | Yes | Consider role-specific rename | Fully reviewed |
| `src/components/sections/home/ServiceShowcase.jsx` | Home service showcase | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/home/WhyWorkWithUs.jsx` | Home value-proposition section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/portfolio/FeaturedWork.jsx` | Featured portfolio work | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/portfolio/PortfolioHero.jsx` | Portfolio hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/portfolio/PortfolioShowcase.jsx` | Portfolio orbit showcase | Yes | Yes | Consider role-specific rename | Fully reviewed |
| `src/components/sections/portfolio/PortfolioShowcase.module.css` | Orbit component styles | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/pricing/PricingHero.jsx` | Pricing hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/pricing/PricingPageSection.jsx` | Pricing plans section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/pricing/SpecificServices.jsx` | Specific-package selector | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service/HowWeWork.jsx` | Services process | Yes | Folder singular | Rename parent to `services` | Fully reviewed |
| `src/components/sections/service/OurServices.jsx` | Services grid section | Yes | Folder singular | Rename parent to `services` | Fully reviewed |
| `src/components/sections/service/ServiceHero.jsx` | Services landing hero | Yes | Folder singular | Rename parent to `services` | Fully reviewed |
| `src/components/sections/service/ServicesShowcase.jsx` | Animated services list | Yes | Folder singular | Rename parent to `services` | Fully reviewed |
| `src/components/sections/service-detail/ServiceDetailPage.jsx` | Service detail composition | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceCTA.jsx` | Detail CTA | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceDetailHero.jsx` | Detail hero | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceDevelopment.jsx` | Development section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceLaunch.jsx` | Launch section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceOverview.jsx` | Overview section | Yes | Yes | Keep | Fully reviewed |
| `src/components/sections/service-detail/sections/ServiceProcess.jsx` | Process section | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/ContactSection.jsx` | Shared contact CTA | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/FaqSection.jsx` | Shared FAQ | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/Hero.jsx` | Shared hero primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/HeroWithForm.jsx` | Shared hero with form | Yes | Conditional | Optional feature co-location | Fully reviewed |
| `src/components/shared/NewsletterSection.jsx` | Shared newsletter section | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/PricingPlans.jsx` | Shared pricing plans | Yes | Yes | Keep | Fully reviewed |
| `src/components/shared/StudioBanner.jsx` | Shared studio banner | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/AccordionItem.jsx` | Accordion item | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/AnimatedMarquee.jsx` | Marquee control | Yes | Potentially orphaned | Confirm/remove | Fully reviewed |
| `src/components/ui/Button.jsx` | Generic button/link | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/CarouselArrowButton.jsx` | Carousel control | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/ContactForm.jsx` | Configurable contact form | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/ContactPopup.jsx` | Contact popup | Yes | Feature-specific placement | Optional contact feature move | Fully reviewed |
| `src/components/ui/ContactPopupButton.jsx` | Popup trigger | Yes | Feature-specific placement | Optional contact feature move | Fully reviewed |
| `src/components/ui/FaqItem.jsx` | FAQ item | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/FooterColumn.jsx` | Footer column | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/FormField.jsx` | Form field primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/GetStartedForm.jsx` | Lead form | Yes | Feature-specific placement | Co-locate with hero/contact feature | Fully reviewed |
| `src/components/ui/GlassTextFilter.jsx` | SVG filter primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/GradientOutlineText.jsx` | Gradient text wrapper | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/Paragraph.jsx` | Paragraph primitive | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/PortfolioCard.jsx` | Portfolio card | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/PricingCard.jsx` | Pricing card | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/PricingPackageForm.jsx` | Pricing package form | Yes | Feature-specific placement | Move to pricing section | Fully reviewed |
| `src/components/ui/ServiceCard.jsx` | Service card | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/ServicesGrid.jsx` | Services grid | Yes | Yes | Keep | Fully reviewed |
| `src/components/ui/SocialLinks.jsx` | Social links | Yes | Yes | Keep | Fully reviewed |

### Configuration coverage

| File Path | Purpose | Naming Correct | Location Correct | Recommendation | Review Status |
|---|---|---|---|---|---|
| `src/config/navigation.js` | Navbar, mega-menu, footer navigation | Yes | Yes | Keep | Fully reviewed |
| `src/config/about/about.js` | About-page content and imagery | Yes | Yes | Keep | Fully reviewed |
| `src/config/admin/blogs.js` | Mock blog fixture | Yes | Questionable if active config | Optional fixture relocation | Fully reviewed |
| `src/config/admin/navigation.js` | Admin navigation | Yes | Yes | Keep | Fully reviewed |
| `src/config/blog/blog.js` | Blog hero/post static data | Yes | Yes | Remove unreferenced `BLOG_POSTS` only as later cleanup | Fully reviewed |
| `src/config/contact/contact.js` | Contact-page content | Yes | Yes | Keep | Fully reviewed |
| `src/config/home/home.constant.js` | Home image constants | `.constant` is outlier | Yes | Optional rename to `home-constants.js`/`home.constants.js` | Fully reviewed |
| `src/config/home/home.js` | Home page content | Yes | Yes | Keep | Fully reviewed |
| `src/config/portfolio/portfolio.js` | Portfolio content | Yes | Yes | Keep | Fully reviewed |
| `src/config/pricing/pricing.js` | Pricing and service package data | Yes | Yes | Keep | Fully reviewed |
| `src/config/service/service.js` | Services landing content | Yes | Yes | Keep | Fully reviewed |
| `src/config/shared/shared.js` | Shared FAQ/contact/newsletter data | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/index.js` | Central service registry and lookup | Yes | Yes | Register KDP and preserve export set | Fully reviewed |
| `src/config/service-detail/main-services/2d-3d-animation.js` | 2D/3D service detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/ai-development.js` | AI service detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/book-design-publishing.js` | Book publishing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/chatbot-development.js` | Chatbot detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/cloud.js` | Cloud detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/digital-marketing.js` | Digital marketing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/graphic-design-branding.js` | Brand/graphic detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/illustration-digital-art.js` | Illustration detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/mobile-app-development.js` | Mobile detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/software-development.js` | Software detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/video-editing-post-production.js` | Video detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/website-design-development.js` | Website detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/main-services/website-maintenance.js` | Maintenance detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/ai-development/ai-agents.js` | AI agents detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/ai-development/ai-integrations.js` | AI integrations detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/ai-development/ai-mobile-apps.js` | AI mobile apps detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/ai-development/ai-technology-consulting.js` | AI consulting detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/ai-development/ai-websites-and-software.js` | AI web/software detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/2d-character-animation.js` | 2D character detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/3d-modeling-and-asset-creation.js` | 3D modeling detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/animated-explainer-videos.js` | Explainer detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/character-rigging-and-animation.js` | Rigging detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/logo-animation.js` | Logo animation detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/animation-2D-3D/motion-graphics.js` | Motion graphics detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/book-Design-publishing/book-layout-and-typesetting.js` | Layout/typesetting detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/book-Design-publishing/children-s-book-formatting.js` | Children’s book detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/book-Design-publishing/ebook-design-and-formatting.js` | Ebook detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/book-Design-publishing/kdp-publishing-formatting.js` | KDP detail | Yes | Parent mixed-case; central registry missing | Normalize parent and add central import/export | Fully reviewed |
| `src/config/service-detail/sub-services/book-Design-publishing/print-ready-book-design.js` | Print-ready book detail | Yes | Parent folder mixed-case | Rename parent to lowercase kebab-case | Fully reviewed |
| `src/config/service-detail/sub-services/chatbot-development/ai-chatbot.js` | AI chatbot detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/chatbot-development/rules-based-chatbot.js` | Rules chatbot detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/cloud/cloud-computing.js` | Cloud computing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/cloud/devops-engineering.js` | DevOps detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/analytics-tracking-and-performance-reporting.js` | Analytics detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/content-marketing-and-strategy.js` | Content marketing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/conversion-rate-optimization-cro.js` | CRO detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/digital-marketing-strategy-and-consulting.js` | Marketing strategy detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/email-marketing-and-automation.js` | Email marketing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/google-ads-and-ppc-advertising.js` | PPC detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/influencer-marketing-and-outreach.js` | Influencer marketing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/meta-ads-facebook-and-instagram.js` | Meta ads detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/search-engine-optimization-seo.js` | SEO detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/digital-marketing/social-media-marketing-and-management.js` | Social marketing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/brand-identity-design.js` | Brand identity detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/business-cards-and-stationery.js` | Stationery detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/logo-design.js` | Logo design detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/marketing-and-advertising-designs.js` | Advertising design detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/posters-flyers-and-banners.js` | Poster/flyer detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/graphic-design-branding/social-media-graphics.js` | Social graphics detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/book-cover-design.js` | Book cover detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/character-design-and-development.js` | Character detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/children-s-book-illustrations.js` | Children’s illustration detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/comic-book-and-graphic-novel-illustrations.js` | Comic illustration detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/custom-illustrations.js` | Custom illustration detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/digital-painting-and-concept-art.js` | Concept art detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/fantasy-and-dnd-character-art.js` | Fantasy art detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/illustration-digital-art/storyboarding.js` | Storyboard detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/mobile-app-development/android-app-development.js` | Android detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/mobile-app-development/cross-platform-development.js` | Cross-platform detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/mobile-app-development/ios-app-development.js` | iOS detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/mobile-app-development/mobile-app-maintenance.js` | Mobile maintenance detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/apis-and-integrations.js` | API detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/automations-and-agents.js` | Automation detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/databases.js` | Database detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/full-stack-web-apps.js` | Full-stack detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/qa-and-review.js` | QA detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/software-development/user-testing.js` | User testing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/video-editing-post-production/color-grading-and-visual-effects.js` | Grading/VFX detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/video-editing-post-production/professional-video-editing.js` | Video editing detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/video-editing-post-production/promotional-and-advertisement-videos.js` | Promotional video detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/video-editing-post-production/social-media-reels-and-shorts.js` | Reels detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/video-editing-post-production/youtube-video-editing.js` | YouTube detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-design-development/business-websites.js` | Business website detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-design-development/custom-websites.js` | Custom website detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-design-development/e-commerce-development.js` | Ecommerce detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-design-development/landing-pages.js` | Landing-page detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-design-development/website-development.js` | Website development detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-maintenance/backup-and-migration.js` | Backup/migration detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-maintenance/bug-fixes.js` | Bug-fix detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-maintenance/speed-optimization.js` | Speed detail | Yes | Yes | Keep | Fully reviewed |
| `src/config/service-detail/sub-services/website-maintenance/website-customization.js` | Customization detail | Yes | Yes | Keep | Fully reviewed |

### Hooks, library, server, utility, and root coverage

| File Path | Purpose | Naming Correct | Location Correct | Recommendation | Review Status |
|---|---|---|---|---|---|
| `src/hooks/useAccordion.js` | Shared accordion state | Yes | Yes | Keep | Fully reviewed |
| `src/hooks/useActiveService.js` | Active service state | Yes | Yes | Optional feature co-location | Fully reviewed |
| `src/hooks/useAuth.js` | Admin auth mutations | Yes | Feature-specific in shared hooks | Optional `hooks/admin/` move | Fully reviewed |
| `src/hooks/useBlogQueries.js` | Blog queries/mutations | Name underspecified scope | Feature-specific in shared hooks | Split/feature move | Fully reviewed |
| `src/hooks/useBlogs.js` | Empty module | Yes | Invalid as empty/dead file | Remove after final reference check | Fully reviewed |
| `src/hooks/useCarousel.js` | Carousel state | Yes | Yes | Keep | Fully reviewed |
| `src/hooks/useContactForm.js` | Contact form state | Yes | Yes | Optional contact feature move | Fully reviewed |
| `src/lib/api/auth.js` | Login/logout client API | Yes | Yes | Keep | Fully reviewed |
| `src/lib/api/blogs.js` | Blog client API | Yes | Yes | Keep | Fully reviewed |
| `src/lib/api/form-errors.js` | API form-error adapter | Yes | Yes | Keep | Fully reviewed |
| `src/lib/api/request.js` | Shared client transport | Yes | Yes | Keep | Fully reviewed |
| `src/lib/api/upload.js` | Upload client API | Yes | Yes | Keep | Fully reviewed |
| `src/lib/validation/blog.js` | Shared blog form fields | Yes | Yes | Keep | Fully reviewed |
| `src/utils/blogs.js` | Blog slug utility | Yes | Feature-specific in generic utils | Move to `src/lib/blogs.js` or blog feature | Fully reviewed |
| `src/server/config/cloudinary.js` | Cloudinary server config | Yes | Yes | Keep | Fully reviewed |
| `src/server/db/connection.js` | PostgreSQL pool | Yes | Yes | Keep | Fully reviewed |
| `src/server/db/migrate.mjs` | Migration runner | Yes | Yes | Keep | Fully reviewed |
| `src/server/db/migrations/001_create_blogs.sql` | Blog migration | Yes | Yes | Keep | Fully reviewed |
| `src/server/db/migrations/002_create_admin_auth.sql` | Auth/session migration | Yes | Yes | Keep | Fully reviewed |
| `src/server/db/migrations/003_create_rate_limits.sql` | Rate-limit migration | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/auth/auth.controller.js` | Auth HTTP controller | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/auth/auth.guard.js` | Auth guard | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/auth/auth.repository.js` | Auth persistence | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/auth/auth.schema.js` | Login schema | Yes | Shared code under server path | Optional move to `lib/validation/auth.js` | Fully reviewed |
| `src/server/modules/auth/auth.service.js` | Auth service | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/auth/auth.session.js` | Session/cookie implementation | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/blog/blog.controller.js` | Blog HTTP controller | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/blog/blog.repository.js` | Blog persistence | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/blog/blog.schema.js` | Blog server schemas | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/blog/blog.service.js` | Blog business service | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/upload/upload.controller.js` | Upload controller | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/upload/upload.schema.js` | Upload validation | Yes | Yes | Keep | Fully reviewed |
| `src/server/modules/upload/upload.service.js` | Cloudinary upload service | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/getClientIp.js` | Client-IP helper | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/password.js` | Password helper | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/rateLimiter.js` | Rate-limit utilities | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/request.js` | Request parsing | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/response.js` | HTTP response helpers | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/sanitizeBlogContent.js` | Blog HTML sanitization | Yes | Yes | Keep | Fully reviewed |
| `src/server/utils/verifyRequestOrigin.js` | Origin verification | Yes | Yes | Keep | Fully reviewed |

### Public, root, and stylesheet coverage

| File/Group | Purpose | Naming Correct | Location Correct | Recommendation | Review Status |
|---|---|---|---|---|---|
| `package.json` | Project scripts/dependencies | Yes | Yes | Keep | Fully reviewed |
| `package-lock.json` | npm dependency lock | Yes | Yes | Keep | Fully reviewed |
| `next.config.mjs` | Next.js config | Yes | Yes | Keep | Fully reviewed |
| `jsconfig.json` | `@/*` alias config | Yes | Yes | Keep | Fully reviewed |
| `eslint.config.mjs` | ESLint config | Yes | Yes | Keep | Fully reviewed |
| `.gitignore` | Generated/env ignore rules | Yes | Yes | Keep | Fully reviewed |
| `.env.example` | Safe environment template | Yes | Yes | Keep | Reviewed by names only |
| `.env.local` | Local environment values | Sensitive; name convention valid | Ignored and not tracked | Do not reproduce/move without secret workflow | Reviewed by presence only |
| `.env.migration` | Migration environment values | Sensitive; name convention valid | Ignored and not tracked | Do not reproduce/move without secret workflow | Reviewed by presence only |
| `README.md` | Project setup documentation | Yes | Yes | Replace create-next-app boilerplate | Fully reviewed |
| `AGENTS.md` | Next.js agent guidance | Yes | Yes | Keep; project-specific guidance may replace | Fully reviewed |
| `blog-api-test.mjs` | Root blog API test script | Script name valid | Root placement questionable | Move to `scripts/tests/` | Fully reviewed |
| `cloudinary-test.mjs` | Root Cloudinary test script | Script name valid | Root placement questionable | Move to `scripts/tests/` | Fully reviewed |
| `blog-test-results.json` | Generated JSON test output | Name valid | Root placement questionable | Move to `test-results/` | Fully reviewed |
| `blog-test-results.md` | Generated Markdown test output | Name valid | Root placement questionable | Move to `test-results/` | Fully reviewed |
| `public/styles/blog-content.css` | Public rich-blog typography | Yes | Yes | Keep | Fully reviewed |
| `public/images/about/` | About-page assets | Mostly kebab-case; `approch-*` typo | Yes | Correct typo if no external references | 8/8 files reference-traced |
| `public/images/contact/` | Contact assets | Yes | Yes | Keep | 1/1 traced |
| `public/images/home/` | Home assets | `aboutLeft`/`aboutRight` outliers | Yes | Optional kebab-case rename | 30/30 traced |
| `public/images/portfolio/` | Portfolio assets | Yes | Yes | Keep | 7 referenced; 9 potentially unreferenced |
| `public/images/pricing/` | Pricing assets | Yes | Yes | Keep | 2/2 traced |
| `public/images/service/` | Shared and service assets | Mostly kebab-case | Yes | Verify one potentially unused desktop background | 26/27 traced |
| `public/images/shared/` | Shared layout assets | Yes | Yes | Keep | 7/7 traced |

## Prioritized Implementation Plan

### P1 — Normalize routing-critical naming

1. Rename `animation-2D-3D` to `animation-2d-3d`.
2. Rename `book-Design-publishing` to `book-design-publishing`.
3. Register `kdp-publishing-formatting` in `src/config/service-detail/index.js`.
4. Standardize `components/admins` to `components/admin`.
5. Standardize `components/sections/service` to `components/sections/services`.
6. Keep mandatory Next.js App Router filenames unchanged.

### P2 — Improve maintainability with low-risk moves

1. Rename `Pagination.js` to `.jsx`.
2. Move `PricingPackageForm.jsx` into the pricing section.
3. Move or remove `useBlogs.js`.
4. Move `src/utils/blogs.js` to a blog-specific library location or retain it only with a clear feature name.
5. Move test scripts and reports out of the root.
6. Replace the create-next-app README with project setup documentation.
7. Verify and remove `BLOG_POSTS` fixture or stale mock blog data.

### P3 — Optional feature grouping

1. Move popup/provider/button and lead forms into a contact feature boundary.
2. Move admin auth/blog hooks under an admin hook namespace.
3. Rename duplicate `PortfolioShowcase` components for page-role clarity.
4. Normalize asset spelling/case after reference verification.

## Coverage and Limitations

- **Total `src` files discovered:** 253
- **Total `src` files fully reviewed:** 253
- **Total `src` files remaining:** 0
- **Public image assets discovered:** 91
- **Public image assets reference-traced:** 81 confirmed or 10 potentially unreferenced, as determined by literal source references
- **Excluded:** `node_modules`, `.next`, `.git`, build output
- **Secret-bearing environment files:** only names/presence reviewed; values were redacted and not printed
- **Binary assets:** inspected as paths and references, not decompressed or analyzed for visual content
- **Working-tree state:** the audit did not alter pre-existing modified or untracked files

## Final Audit Status

The folder structure and naming audit is complete for all project-owned `src` source/configuration files. The report records no source moves or renames and provides a migration plan based on the actual responsibilities and references found.

