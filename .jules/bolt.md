## 2024-05-22 - Debouncing Config Persistence
**Learning:** For slider inputs that persist state (like audio settings), immediate persistence causes performance issues (IO/storage thrashing). However, the audio/visual effect must remain immediate for user feedback.
**Action:** Decouple the effect from the persistence. Apply the effect immediately, but debounce the persistence (e.g., 500ms). Crucially, always call `.flush()` on the debounced function in `onUnmounted` to ensure pending saves are not lost when the user navigates away quickly.
