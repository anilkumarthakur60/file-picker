---
'@anil-labs/file-picker-core': minor
'@anil-labs/file-picker-element': minor
---

Open the picker from inside a modal dialog, show why something failed, and fix accessibility issues.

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
