## 2024-10-24 - Debounce Persistence on Unmount
**Learning:** When debouncing configuration saves (persistence), relying on the default debounce behavior or `cancel()` on unmount causes data loss if the user navigates away immediately after a change.
**Action:** Always use `.flush()` on the debounced function within `onUnmounted` to ensure pending writes are committed.
