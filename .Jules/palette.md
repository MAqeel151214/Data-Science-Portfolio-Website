
## 2024-05-18 - Replacing Native Tooltips with Styled Tooltips
**Learning:** Native browser `title` attributes on icon-only buttons create an inconsistent, unpolished UI experience and don't match the design system's aesthetic or interaction patterns.
**Action:** Always replace native `title` attributes with the design system's `Tooltip` component while maintaining an `aria-label` on the trigger for screen reader accessibility.
## 2024-05-15 - Top Navigation Accessibility Enhancements
**Learning:** Icon-only buttons mapping to keyboard shortcuts need explicit visual and screen-reader context. While a native `title` attribute works, replacing it with a styled Tooltip provides a more deliberate and accessible hover state that surfaces the keyboard shortcut directly to users visually. Additionally, dynamic mobile menus must use `aria-expanded` and `aria-controls` together with a matching `id` on the container to properly announce state changes to screen reader users when toggling the menu.
**Action:** When creating icon-only action buttons (especially those with shortcuts), use Radix Tooltip with `<kbd>` styling instead of native titles. For custom toggleable regions (like mobile menus), always pair `aria-expanded` with `aria-controls` pointing to the collapsible container's `id`.
## 2024-05-14 - Tooltips for icon-only buttons
**Learning:** Some components might have icon-only buttons lacking visual hints for sighted users. The app correctly wraps everything in `TooltipProvider` at the root, so `Tooltip` components from `shadcn/ui` can be used safely anywhere.
**Action:** When auditing icon-only buttons, prioritize using Shadcn `Tooltip` to explain their purpose while keeping the standard `aria-label` attribute on the button element for screen readers.
