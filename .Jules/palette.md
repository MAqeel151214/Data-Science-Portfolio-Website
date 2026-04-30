
## 2024-05-18 - Replacing Native Tooltips with Styled Tooltips
**Learning:** Native browser `title` attributes on icon-only buttons create an inconsistent, unpolished UI experience and don't match the design system's aesthetic or interaction patterns.
**Action:** Always replace native `title` attributes with the design system's `Tooltip` component while maintaining an `aria-label` on the trigger for screen reader accessibility.
## 2024-05-15 - Top Navigation Accessibility Enhancements
**Learning:** Icon-only buttons mapping to keyboard shortcuts need explicit visual and screen-reader context. While a native `title` attribute works, replacing it with a styled Tooltip provides a more deliberate and accessible hover state that surfaces the keyboard shortcut directly to users visually. Additionally, dynamic mobile menus must use `aria-expanded` and `aria-controls` together with a matching `id` on the container to properly announce state changes to screen reader users when toggling the menu.
**Action:** When creating icon-only action buttons (especially those with shortcuts), use Radix Tooltip with `<kbd>` styling instead of native titles. For custom toggleable regions (like mobile menus), always pair `aria-expanded` with `aria-controls` pointing to the collapsible container's `id`.

## 2026-04-16 - Adding Tooltips to Icon-Only Buttons
**Learning:** Tooltips are a critical part of the UX for icon-only buttons as they provide necessary context for users. When integrating `Tooltip` components with React lists (e.g., social links map) or Framer Motion `AnimatePresence`, it is crucial to place the `key` prop correctly on the `Tooltip` rather than the inner element to avoid React warnings, and Tooltips wrap nicely around `motion` components without breaking exit animations.
**Action:** Consistently use the design system's `Tooltip` component for all icon-only buttons. Ensure correct prop placement (e.g., `key`) when mapping over arrays or using animation libraries.

## 2024-06-25 - Skip to Content and SPA Route Focus Management
**Learning:** Single Page Applications (SPAs) often fail to announce page changes to screen readers and force keyboard users to tab through the navigation on every route change. Implementing a "Skip to content" link and programmatically shifting focus to a main content container (with `tabIndex={-1}`) upon route change is critical for a smooth accessibility experience in SPAs.
**Action:** When working on SPA layouts (e.g., in `App.tsx`), always include a visually hidden but focusable "Skip to content" link. Additionally, intercept route changes using `useEffect` to call `focus()` on the main content container (`id="main-content"`), ensuring `tabIndex={-1}` and `focus-visible:outline-none` are applied to the container so it receives programmatic focus without showing an unwanted focus ring.
