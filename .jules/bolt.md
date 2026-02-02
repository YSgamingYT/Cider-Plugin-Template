## 2024-10-18 - Config Persistence vs Responsiveness
**Learning:** For slider inputs that affect both immediate audio/visuals and persisted configuration, separate the two actions. Update the audio/visuals immediately for responsiveness, but debounce the configuration persistence to prevent excessive I/O or state updates.
**Action:** Use `lodash.debounce` for the save function, and always call `.flush()` in `onUnmounted` to ensure pending saves are written when the component is destroyed.
