# @anil-labs/file-picker-element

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

### Patch Changes

- Updated dependencies [cc533e1]
  - @anil-labs/file-picker-core@0.2.0

## 0.1.1

### Patch Changes

- Maintenance release. Toolchain and development dependencies refreshed across the
  repository  Vite 8.2, `@vitejs/plugin-react` 6.0.5 and the GitHub Actions suite to v5 
  and the documentation site is now published at
  https://anilkumarthakur60.github.io/file-picker/, so the links in each package README
  resolve.

  No runtime code changed: the shipped bundles, type declarations, stylesheet and public API
  are identical to 0.1.0.

- Updated dependencies
  - @anil-labs/file-picker-core@0.1.1

## 0.1.0

Initial release.

- `<file-picker>` custom element  registered on import, no framework required.

- Attribute and property coverage for the engine's options, with `fp:*` DOM events for every callback.

- Declares `"sideEffects": true`, since importing the package defines the element.

- Requires Node >= 22.
