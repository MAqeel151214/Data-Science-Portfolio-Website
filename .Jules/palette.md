
## 2024-05-18 - Replacing Native Tooltips with Styled Tooltips
**Learning:** Native browser `title` attributes on icon-only buttons create an inconsistent, unpolished UI experience and don't match the design system's aesthetic or interaction patterns.
**Action:** Always replace native `title` attributes with the design system's `Tooltip` component while maintaining an `aria-label` on the trigger for screen reader accessibility.
## 2024-05-15 - Top Navigation Accessibility Enhancements
**Learning:** Icon-only buttons mapping to keyboard shortcuts need explicit visual and screen-reader context. While a native `title` attribute works, replacing it with a styled Tooltip provides a more deliberate and accessible hover state that surfaces the keyboard shortcut directly to users visually. Additionally, dynamic mobile menus must use `aria-expanded` and `aria-controls` together with a matching `id` on the container to properly announce state changes to screen reader users when toggling the menu.
**Action:** When creating icon-only action buttons (especially those with shortcuts), use Radix Tooltip with `<kbd>` styling instead of native titles. For custom toggleable regions (like mobile menus), always pair `aria-expanded` with `aria-controls` pointing to the collapsible container's `id`.

## 2026-04-16 - Adding Tooltips to Icon-Only Buttons
**Learning:** Tooltips are a critical part of the UX for icon-only buttons as they provide necessary context for users. When integrating `Tooltip` components with React lists (e.g., social links map) or Framer Motion `AnimatePresence`, it is crucial to place the `key` prop correctly on the `Tooltip` rather than the inner element to avoid React warnings, and Tooltips wrap nicely around `motion` components without breaking exit animations.
**Action:** Consistently use the design system's `Tooltip` component for all icon-only buttons. Ensure correct prop placement (e.g., `key`) when mapping over arrays or using animation libraries.
## 2024-05-19 - Keyboard Navigation and Focus States
**Learning:** Adding a "Skip to main content" link and explicit `focus-visible` states to navigation elements dramatically improves the experience for keyboard and screen reader users, making it easier to bypass repetitive nav and visually track focus.
**Action:** Always include a "Skip to main content" link that targets the main content container with `tabIndex={-1}` and `outline-none`. Consistently apply explicit `focus-visible` ring utilities (`focus-visible:ring-2 focus-visible:ring-ring`, etc.) to interactive elements like custom navigation links that might lack default browser focus indicators.
