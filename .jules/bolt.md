# Bolt's Journal ⚡

## 2024-05-22 - Debouncing Persistence
**Learning:** For slider inputs affecting application state, update audio/visuals immediately for responsiveness, but debounce configuration persistence to prevent excessive I/O.
**Action:** Use `lodash/debounce` for the persistence call, and keep the visual/audio update direct.
