# Repository Instructions

## Project shape

- This is a single npm project. The React 18 and TypeScript component library is in `src/`; its interactive documentation site is in `demo/`.
- Preserve the one-project layout. Keep reusable components, their documentation pages, and package entry points in their existing directories.

## Component changes

- Compose existing Atelier controls in composite components and documentation. Check table headers, pagination footers, dialogs and toolbars for repeated selectors, fields and actions. Verify each shared control at narrow widths, including its open menu, keyboard selection and reset behavior.
- Implement components as typed React function components. Reuse the existing CSS variables and `cx` helper, and keep each component's styles in `src/styles/<component>.css`.
- Import a component's CSS from its source module so consuming that component loads its styles automatically. Keep the shared theme in `src/styles/theme.css`.
- For each new public component, update `src/index.ts`, add a dedicated `src/entries/<component>.ts`, add its ESM/CJS/type subpath to `package.json`, and register the entry in `vite.lib.config.ts`. Keep the package entry and generated CSS independently loadable.
- Use semantic HTML and accessible names, keyboard behavior, visible focus, and state attributes for interactive controls. Respect reduced-motion preferences for animation.

## Design system and framework adapters

- For changes to component visuals, interaction behavior, theme tokens, animation, or a future framework port, follow [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) and [`DESIGN_SYSTEM.zh-CN.md`](./DESIGN_SYSTEM.zh-CN.md). These documents define the cross-framework visual, interaction, accessibility, and Vue 3+ translation contract.
- Treat `src/styles/theme.css` as the runtime token source of truth. Keep [`design-tokens.json`](./design-tokens.json) synchronized; preserve the `--at-` CSS variable and class prefixes.
- Preserve controlled state, event meaning, custom-content seams, keyboard behavior, focus handling, and reduced-motion behavior across adapters. The accessibility clauses are acceptance criteria, not an audit claim about every existing component.
- Keep framework-specific rendering and state isolated in adapters. Do not make React consumers depend on Vue unless the package scope explicitly calls for it.

## Documentation site

- Add each component as its own navigation item under the appropriate category in `demo/main.tsx`; the existing global search is generated from that navigation list.
- Give each component its own page with usage examples and an API reference table. Every `ExampleCard` must include a complete standalone TSX code sample with imports and any required local state.
- Keep example imports aligned with the component's published subpath, such as `atelier-ui/button`.
- Keep the public component catalog in `README.md` aligned with exports from `src/index.ts`; update it when public modules are added, removed, or renamed.

## Acceptance checks for new and enhanced components

- Compare the affected component and its subcomponents with the current Ant Design documentation. Use [the component comparison](./COMPONENT_COVERAGE.zh-CN.md) to locate earlier findings and update its affected row when closing a recorded gap. Check what a user can actually do through Atelier's existing API. Preserve equivalent APIs and implement missing behaviors. For compound components, expose related parts on their parent and demonstrate the public access pattern, for example `const { Title } = Typography`. Keep existing named exports usable.
- Give every component-specific public prop a distinct runnable example. Exercise the behavior it controls and show observable output for callbacks. Use Atelier components for example controls throughout the preview and the complete, copyable TSX, including prop selectors, checkboxes, buttons and language selectors. Verify both render the same example.
- Check the affected examples in the browser using the original Atelier styles. Left-align checkbox rows and vertically center the label, checkmark and indeterminate dash. Center input icons and dropdown chevrons vertically, use legible icon sizes, leave space between icons and text, and inset trailing chevrons from the edge. Check empty and filled fields. Use the library search icon in the global search trigger and dialog. Verify the compact icon-only button remains centered when its shortcut is hidden.
- When documentation navigation changes, check the sidebar in both states. Check that every navigation item centers its icon against single- and two-line labels and keeps it centered in icon-only mode. Center its toggle arrow against the page title, center each category chevron against its label, and visibly distinguish expanded groups from their children.
- Check affected pages in Chinese, English, light and dark themes. For preference changes, switch the language and theme, reload a component deep link, and confirm the initial render restores both choices from localStorage.
- After changing public modules, hooks or theme tokens, verify the overview statistics against the published entries, exported hooks and token definitions.

## Verification

- Before handoff, run `npm run typecheck`, `npm run build`, and `git diff --check` for code changes. Report the commands actually run and their results.
- Review package exports and the demo navigation when adding public components.
