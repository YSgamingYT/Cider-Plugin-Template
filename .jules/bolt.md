## 2024-10-18 - Debounce Persistence vs UI
**Learning:** For slider inputs affecting application state, update audio/visuals immediately for responsiveness, but debounce configuration persistence to prevent excessive I/O.
**Action:** Use `lodash/debounce` for config saves and `.flush()` in `onUnmounted`.
