
## 2024-05-18 - Replacing Native Tooltips with Styled Tooltips
**Learning:** Native browser `title` attributes on icon-only buttons create an inconsistent, unpolished UI experience and don't match the design system's aesthetic or interaction patterns.
**Action:** Always replace native `title` attributes with the design system's `Tooltip` component while maintaining an `aria-label` on the trigger for screen reader accessibility.
## 2024-05-15 - Top Navigation Accessibility Enhancements
**Learning:** Icon-only buttons mapping to keyboard shortcuts need explicit visual and screen-reader context. While a native `title` attribute works, replacing it with a styled Tooltip provides a more deliberate and accessible hover state that surfaces the keyboard shortcut directly to users visually. Additionally, dynamic mobile menus must use `aria-expanded` and `aria-controls` together with a matching `id` on the container to properly announce state changes to screen reader users when toggling the menu.
**Action:** When creating icon-only action buttons (especially those with shortcuts), use Radix Tooltip with `<kbd>` styling instead of native titles. For custom toggleable regions (like mobile menus), always pair `aria-expanded` with `aria-controls` pointing to the collapsible container's `id`.

## 2026-04-16 - Adding Tooltips to Icon-Only Buttons
**Learning:** Tooltips are a critical part of the UX for icon-only buttons as they provide necessary context for users. When integrating `Tooltip` components with React lists (e.g., social links map) or Framer Motion `AnimatePresence`, it is crucial to place the `key` prop correctly on the `Tooltip` rather than the inner element to avoid React warnings, and Tooltips wrap nicely around `motion` components without breaking exit animations.
**Action:** Consistently use the design system's `Tooltip` component for all icon-only buttons. Ensure correct prop placement (e.g., `key`) when mapping over arrays or using animation libraries.

## 2024-05-19 - Skip to Content & React Router Hash Focus
**Learning:** In SPAs using React Router and framer-motion, adding a "Skip to Content" link isn't as simple as linking to an ID. Framer-motion transitions often strip native focus behaviors, and manually capturing `#hash` routes via `useEffect` requires explicitly calling `.focus({ preventScroll: true })` alongside `.scrollIntoView()`. Additionally, target containers must be made programmatically focusable (`tabIndex={-1}`) but visually hidden (`focus:outline-none`) to prevent ugly outlines when the hash navigation is handled.
**Action:** When implementing 'skip to content' navigation or hash links in a framer-motion/React Router SPA, always explicitly shift focus via JS (`el.focus({ preventScroll: true })`) during navigation, and ensure the target element has `tabIndex={-1}` and `focus:outline-none focus-visible:outline-none`.
