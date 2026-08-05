
## 2024-05-18 - Replacing Native Tooltips with Styled Tooltips
**Learning:** Native browser `title` attributes on icon-only buttons create an inconsistent, unpolished UI experience and don't match the design system's aesthetic or interaction patterns.
**Action:** Always replace native `title` attributes with the design system's `Tooltip` component while maintaining an `aria-label` on the trigger for screen reader accessibility.
## 2024-05-15 - Top Navigation Accessibility Enhancements
**Learning:** Icon-only buttons mapping to keyboard shortcuts need explicit visual and screen-reader context. While a native `title` attribute works, replacing it with a styled Tooltip provides a more deliberate and accessible hover state that surfaces the keyboard shortcut directly to users visually. Additionally, dynamic mobile menus must use `aria-expanded` and `aria-controls` together with a matching `id` on the container to properly announce state changes to screen reader users when toggling the menu.
**Action:** When creating icon-only action buttons (especially those with shortcuts), use Radix Tooltip with `<kbd>` styling instead of native titles. For custom toggleable regions (like mobile menus), always pair `aria-expanded` with `aria-controls` pointing to the collapsible container's `id`.

## 2026-04-16 - Adding Tooltips to Icon-Only Buttons
**Learning:** Tooltips are a critical part of the UX for icon-only buttons as they provide necessary context for users. When integrating `Tooltip` components with React lists (e.g., social links map) or Framer Motion `AnimatePresence`, it is crucial to place the `key` prop correctly on the `Tooltip` rather than the inner element to avoid React warnings, and Tooltips wrap nicely around `motion` components without breaking exit animations.
**Action:** Consistently use the design system's `Tooltip` component for all icon-only buttons. Ensure correct prop placement (e.g., `key`) when mapping over arrays or using animation libraries.

## 2024-05-18 - Hash Navigation & Focus Management in Framer Motion Apps
**Learning:** In React Single Page Applications (SPAs) with animation libraries like Framer Motion, native hash link navigation (like 'Skip to Content') is often intercepted or disrupted by page transitions. If the target element is within an `<AnimatePresence>` block, it may unmount/remount, losing focus.
**Action:** When implementing 'skip to content' links, place the target container (`id="main-content"`) outside of the `<AnimatePresence>` block. Give it `tabIndex={-1}` and `focus:outline-none` so it can receive programmatic focus without an ugly visible ring. In the hash navigation hook, explicitly call `el.focus({ preventScroll: true })` after scrolling to ensure keyboard users are properly moved to the main content.
## 2024-05-19 - SPA Hash Navigation and Skip Links
**Learning:** In SPAs, default browser behavior for hash links (like "Skip to content") is often intercepted, causing the visual scroll to happen without transferring keyboard/screen-reader focus.
**Action:** When implementing hash-based navigation or "Skip to main content" links in a SPA, ensure the target element (e.g., `<main>` or `id="main-content"`) has `tabIndex={-1}` so it can receive programmatic focus, use utility classes like `focus:outline-none focus-visible:outline-none` to prevent unwanted visible focus rings on layout elements, and explicitly call `element.focus({ preventScroll: true })` alongside `element.scrollIntoView()` when a route hash changes.
