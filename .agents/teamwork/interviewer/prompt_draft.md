This is a single self-contained fix; keep it small and focused. Refine the global background of the IKKA Studios portfolio website by removing the watermark text and spade logo, placing the Grainient WebGPU component as the full-page canvas background with visible, crisp grains, and perfecting the presentation and UI blending across light and dark modes.

Working directory: c:\Work\EKKA\ekka
Integrity mode: development

## Requirements

### R1. Remove Background Watermark Elements
Remove the `ekka` text and spade logo watermark elements from the global background container (`GlobalGrainientBackground` in `src/components/ikka/site.tsx`), leaving strictly the Grainient canvas effect in the background layer.

### R2. Perfect Full-Page Canvas Grainient Background
Establish the Grainient effect as the main background canvas across the full page, ensuring page elements blend cleanly around it. Tune Grainient parameters and styling so that individual grains are crisp and clearly visible with prominent dynamic wave character, perfected across both light and dark modes.

### R3. Test Suite Alignment and Build Verification
Update existing test suites (specifically `src/test/grainient-verification.test.tsx`) to align with the removal of the background watermark. Ensure all Vitest tests pass (`npm test`), TypeScript check passes with zero errors (`npx tsc --noEmit`), and the production build completes successfully (`npm run build`).

### R4. Progress Log Maintenance
Maintain `progress.md` as an append-only log. Append a dated report detailing completed work, test and build checks, and any remaining observations; never replace or delete earlier entries.

## Verification Resources
- Test runner: `npm test` (Vitest suite covering Grainient background mounting, cleanup, and theme color ramp integrity)
- Type checker: `npx tsc --noEmit`
- Build script: `npm run build`
- Visual checks: Browser verification of the full-page Grainient canvas, crisp visible grain structure, dynamic wave motion, and clean UI blending in both light and dark themes.

## Acceptance Criteria

### Visual & Functional
- [ ] The `ekka` text and spade watermark markup and styles are completely removed from the background.
- [ ] The Grainient component spans the full-page canvas background with visible, crisp grains.
- [ ] The Grainient effect presents dynamic wave motion with balanced contrast, brightness, and colors in both light and dark modes.
- [ ] Foreground content, navigation, and page elements blend seamlessly over the Grainient canvas in both themes.

### Code Quality & Testing
- [ ] `npm test` passes with 0 test failures, with test cases updated to reflect watermark removal.
- [ ] `npx tsc --noEmit` passes with 0 type errors.
- [ ] `npm run build` builds without errors.
- [ ] A dated summary of changes and verification results is appended to `progress.md` without modifying prior entries.
