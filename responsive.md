# MASTER TASK: COMPLETE WEBSITE-WIDE RESPONSIVE DESIGN & MOBILE OPTIMIZATION

Act as a Senior Frontend Engineer, UI/UX Designer, and Responsive Design Specialist.

Your task is to perform a COMPLETE RESPONSIVE DESIGN AUDIT AND IMPLEMENTATION across this entire website.

The website contains multiple pages, layouts, components, widgets, sections, navigation systems, forms, tables, cards, dashboards, and other UI elements.

Currently, many pages are not properly responsive, especially on mobile devices.

I do NOT want you to fix only the homepage or a few selected components. I want you to inspect, optimize, and fix EVERY SINGLE PAGE AND COMPONENT throughout the entire project.

## 1. FIRST: UNDERSTAND THE ENTIRE PROJECT

Before making changes:

- Inspect the complete project structure.
- Identify the frontend framework, styling system, component library, and existing design system.
- Identify all available routes and pages.
- Identify shared layouts, reusable components, headers, footers, sidebars, navigation menus, widgets, forms, tables, modals, and other UI elements.
- Identify components that are shared across multiple pages.
- Inspect existing responsive CSS, media queries, breakpoints, and layout rules.
- Identify fixed widths, fixed heights, overflowing containers, oversized elements, and layouts that break on smaller screens.

Create a complete understanding of the website before implementing changes.

Do not assume that fixing shared CSS alone will resolve every page.

## 2. MOBILE-FIRST RESPONSIVE DESIGN

Optimize the entire website using a mobile-first responsive approach.

Every page must adapt naturally to different screen sizes without horizontal scrolling, broken layouts, overlapping elements, or poorly positioned content.

Test and optimize for these screen widths:

- 320px – Small mobile phones.
- 360px – Standard Android phones.
- 375px – iPhone-sized screens.
- 390px – Modern smartphones.
- 414px – Larger smartphones.
- 430px – Large mobile devices.
- 600px – Small tablets.
- 768px – Tablets.
- 1024px – Small laptops and tablets.
- 1280px – Standard desktop screens.
- 1440px – Large desktop screens.
- 1920px – Wide desktop screens.

Do not simply shrink desktop elements to fit mobile. Redesign the arrangement of elements where necessary while preserving the original visual identity.

## 3. FIX EVERY PAGE AND SECTION

Go through every route and page individually.

For each page:

- Ensure the main content fits perfectly within the viewport.
- Remove unnecessary fixed widths.
- Fix containers that exceed screen boundaries.
- Make columns stack vertically when necessary.
- Adjust spacing and padding for smaller screens.
- Ensure headings and paragraphs wrap naturally.
- Prevent text from being cut off or overflowing.
- Make images responsive and properly scaled.
- Ensure cards fit within the available screen width.
- Correct alignment and positioning.
- Make sections visually balanced on mobile.
- Ensure all content remains readable and accessible.

Do not hide important content simply to make the page look responsive.

## 4. NAVIGATION AND MENUS

Optimize all navigation systems.

Desktop:
- Preserve the existing desktop navigation and its appearance.
- Maintain proper spacing and alignment.

Mobile:
- Implement or improve a clean mobile navigation system.
- Use a responsive hamburger menu where appropriate.
- Ensure menus open and close correctly.
- Prevent navigation items from overflowing.
- Make dropdowns usable on touchscreens.
- Ensure menus do not cover important content unexpectedly.
- Keep logos and navigation controls properly aligned.
- Ensure mobile navigation works on every page.

## 5. CARDS, WIDGETS AND COMPONENTS

This is extremely important.

Inspect and optimize EVERY individual widget and reusable component.

Pay particular attention to:

- Cards and card grids.
- Statistics and analytics widgets.
- Dashboard components.
- Charts and graphs.
- Tables and data displays.
- Buttons and button groups.
- Input fields and forms.
- Search bars.
- Dropdowns and select menus.
- Tabs and tab navigation.
- Accordions.
- Modals and dialogs.
- Popovers and tooltips.
- Image galleries.
- Sliders and carousels.
- Progress indicators.
- Notifications and alerts.
- Badges and labels.
- Pricing sections.
- Feature grids.
- Testimonials.
- Product sections.
- Footer sections.

For mobile:

- Widgets must fit within the available screen width.
- Cards should stack or rearrange intelligently.
- Grid layouts should use appropriate column counts.
- Buttons must be appropriately sized for touch interaction.
- Text must remain readable.
- Icons must not become oversized or misaligned.
- Charts must remain visible and usable.
- Tables should use responsive strategies such as horizontal scrolling within their own container, compact layouts, or alternative mobile presentations where appropriate.
- Forms should use full-width inputs when suitable.
- Modals should fit within the viewport.
- No component should cause horizontal overflow.

Do not apply one generic solution to every component. Choose the best responsive layout for each widget.

## 6. TYPOGRAPHY AND SPACING

Establish consistent responsive typography.

Use fluid typography where appropriate, such as CSS clamp().

Optimize:
- Main headings.
- Section headings.
- Subheadings.
- Paragraphs.
- Navigation text.
- Card titles.
- Labels.
- Buttons.
- Form descriptions.

Ensure text does not become too small on mobile or excessively large on desktop.

Use consistent responsive spacing.

Reduce excessive desktop padding on mobile while maintaining sufficient breathing room.

## 7. IMAGES, ICONS AND MEDIA

Ensure all images and media elements behave responsively.

- Prevent images from stretching or becoming distorted.
- Use appropriate object-fit and object-position.
- Ensure image containers maintain appropriate aspect ratios.
- Prevent images from overflowing their parent containers.
- Optimize background images for mobile.
- Ensure icons remain correctly aligned with their text.
- Maintain consistent image sizing across responsive layouts.

## 8. RESPONSIVE CSS ARCHITECTURE

Improve the existing responsive styling without introducing unnecessary complexity.

Requirements:

- Reuse existing design tokens and CSS variables.
- Maintain a consistent breakpoint strategy.
- Avoid duplicated media queries.
- Avoid excessive !important declarations.
- Avoid unnecessary fixed pixel dimensions.
- Prefer flexible layouts using Flexbox and CSS Grid.
- Use min-width: 0 where necessary to prevent flex/grid overflow.
- Use max-width: 100% where appropriate.
- Ensure box-sizing: border-box is consistently applied.
- Use responsive units such as %, rem, vw, and clamp() appropriately.
- Avoid introducing conflicting styles.
- Keep components reusable and maintainable.

If the project already has a design system, improve and extend it instead of creating a completely separate one.

## 9. PRESERVE THE EXISTING DESIGN AND FUNCTIONALITY

IMPORTANT:

I want the website to become more responsive, NOT to receive a completely different design.

Preserve:
- Existing brand identity.
- Existing colors.
- Existing typography style.
- Existing visual hierarchy.
- Existing desktop layouts wherever they already work.
- Existing animations and transitions.
- Existing component functionality.
- Existing API integrations.
- Existing business logic.
- Existing routes and navigation functionality.

Do not remove features, content, widgets, or sections just to simplify mobile layouts.

Do not replace working components unnecessarily.

Do not break desktop responsiveness while improving mobile responsiveness.

## 10. INTERACTION AND TOUCH OPTIMIZATION

Ensure the website works properly on touchscreens.

- Buttons should have comfortable touch targets.
- Dropdowns must work without hover.
- Menus must work on touch devices.
- Interactive elements must not overlap.
- Forms must be easy to complete on mobile.
- Inputs must not cause unexpected zooming on iPhones.
- Modals must be scrollable when content exceeds screen height.
- Sticky headers must not occupy excessive mobile screen space.
- Ensure focus states and keyboard navigation remain functional.

## 11. TEST EVERY PAGE AFTER IMPLEMENTATION

Do not finish after changing CSS.

Perform a systematic responsive verification of every available route.

Use the browser or available browser-testing tools to inspect pages at different viewport sizes.

Check for:

- Horizontal scrolling.
- Elements extending outside the viewport.
- Overlapping content.
- Broken grids.
- Misaligned cards.
- Unreadable typography.
- Cut-off text.
- Oversized widgets.
- Broken navigation.
- Incorrect image scaling.
- Inaccessible buttons.
- Modals extending beyond the screen.
- Tables breaking the layout.
- Footer and header issues.

If you find an issue, fix it and verify again.

Check both portrait and landscape mobile orientations where relevant.

Run the project's existing build, lint, and tests where available. Fix any regressions introduced by your changes.

## 12. EXECUTION STRATEGY

Work systematically:

PHASE 1: Project inspection and responsive audit.

PHASE 2: Identify shared layout and global styling problems.

PHASE 3: Fix global responsive foundations and breakpoints.

PHASE 4: Fix shared components and navigation.

PHASE 5: Optimize every individual page and its sections.

PHASE 6: Optimize all widgets, forms, tables, charts, and interactive components.

PHASE 7: Test every route at mobile, tablet, laptop, and desktop widths.

PHASE 8: Fix remaining issues and perform final regression testing.

Do not stop after the audit. Actually implement the fixes.

Do not stop after fixing the homepage.

Do not ask me to manually identify pages that need fixing. Discover all routes from the project yourself.

Do not leave pages unfinished simply because they require individual responsive adjustments.

If the project is too large to handle in one pass, work through it in logical groups and maintain a checklist of completed and remaining pages. Continue until every page has been addressed.

## 13. FINAL QUALITY STANDARD

The finished website must:

- Look professionally designed on mobile phones.
- Have no unintended horizontal page scrolling.
- Display all widgets and components correctly.
- Have balanced spacing and typography.
- Have clean and intuitive mobile navigation.
- Preserve its original desktop appearance.
- Work consistently across different browsers and screen sizes.
- Maintain all existing functionality.

**FINAL INSTRUCTION:**

Treat this as a complete professional responsive redesign and engineering task, not a quick CSS adjustment.

Your priority is to make EVERY PAGE, EVERY SECTION, EVERY WIDGET, AND EVERY COMPONENT fully responsive, visually balanced, and easy to use, with particular attention to mobile phones.

Start by auditing the entire project, then implement the changes directly in the existing codebase. Do not merely provide recommendations or a report. I expect actual code modifications and verification.

Now perform a SECOND, independent mobile responsiveness audit of the entire website.

Do not assume your previous changes are correct.

Revisit every route using actual mobile viewport sizes, especially 320px, 360px, 375px, 390px and 430px.

Inspect every section by scrolling through the complete page, not just the initial viewport.

Look specifically for subtle problems:
- Cards that are slightly wider than the screen.
- Widgets with content cut off.
- Headings wrapping awkwardly.
- Excessive empty spaces.
- Buttons that are too small.
- Charts and tables that are difficult to use.
- Misaligned icons.
- Sections with inconsistent mobile padding.
- Footer elements that stack incorrectly.
- Modals and dropdowns that overflow.
- Components that look acceptable individually but break when placed together.

Fix every issue you discover directly in the code.

Finally, verify desktop layouts again to ensure no desktop regressions were introduced.

Provide a completion report listing all pages inspected, issues fixed, and any remaining problems. Do not claim a page was tested if it was not actually tested.