# @anil-labs/file-picker-core

## 0.2.0

### Minor Changes

- cc533e1: Open the picker from inside a modal dialog, show why something failed, and fix accessibility issues.
  
  **New**
  
  - `container` option: attach the picker inside a modal dialog (Radix, shadcn/ui). It covers the whole window, and Escape closes only the picker. Accepts an element, or a function that is called on every open.
  - `errorMessage` option: choose the text of error toasts. `createRestAdapter` now throws an exported `HttpError` with `status` and the parsed `body`.
  - `uploadMedia()` may return `{ items, failed }` when some files were refused. New label: `uploadSomeFailed`.
  - `typeFilters: []` hides the type filter, and `showTags: false` the tag filter.
  - `<file-picker>`: `container` and `errorMessage` properties and the `show-tags` attribute.
  
  **Fixed**
  
  - The count chip and the "Select n" button are now updated by `setSelected()` and for an initial `selected`.
  - Escape closes an open folder dropdown before the dialog around it.
  - `destroy()` no longer resets a scroll lock that the picker did not set.
  - The text on tinted chips and options meets the 4.5:1 contrast ratio.
  
  **May need changes in your code**
  
  - Cards are now `role="row"` in a `grid`, not `role="option"` in a `listbox`. Update tests that look for `option`.
  - The return type of `FilePickerAdapter.uploadMedia()` is wider. Code that calls an adapter directly may need a type check.

## 0.1.2

### Patch Changes

- c880745: Align the card selection checkbox and action buttons on one row, and size touch targets so they no longer overlap on narrow cards.

## 0.1.1

### Patch Changes

- Maintenance release. Toolchain and development dependencies refreshed across the
  repository Vite 8.2, `@vitejs/plugin-react` 6.0.5 and the GitHub Actions suite to v5
  and the documentation site is now published at
  https://anilkumarthakur60.github.io/file-picker/, so the links in each package README
  resolve.

  No runtime code changed: the shipped bundles, type declarations, stylesheet and public API
  are identical to 0.1.0.

## 0.1.0

Initial release.

- Framework-agnostic picker engine: folders, upload, search, type/tag filters, inline metadata editing, delete, and single/multi selection with shift-click ranges.

- Pluggable `FilePickerAdapter` contract, plus `createMemoryAdapter()` for demos and tests and `createRestAdapter()` for a JSON/REST backend.

- `createRestAdapter` defaults target a Laravel `fast-api-crud` v3 media API: `medias` / `media-folders` endpoints, `page` + `rowsPerPage` pagination (`rowsPerPage=0` for all), and scope filters in a single JSON `filters` param. Override `toListParams`, `mapMedia`, `mapFolder` or `parseList` for other shapes.

- Uploads ignore rows without a usable id, so an API that answers with only a message returns `[]` rather than a phantom item.

- Theming through `--fp-*` custom properties with light/dark/auto; `--fp-accent` colours text and borders while `--fp-accent-solid` fills controls, so both stay legible in either theme.

- Selection is shown by the card checkbox alone cards take no border, and the keyboard focus ring is gated behind real key input.

- Accessibility: roving tabindex over the grid, `role="listbox"`/`option`, focus trapping in dialogs, 44px touch targets, RTL via logical properties, and `prefers-reduced-motion` support.

- Ships `styles.css`; `sideEffects` whitelists `**/*.css` so bundlers keep it.

- Requires Node >= 22.
