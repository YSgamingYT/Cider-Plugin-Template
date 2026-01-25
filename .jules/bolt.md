## 2024-10-24 - Debounce Persistence Pattern
**Learning:** Rapid updates to configuration state (e.g., from sliders) can cause performance issues if not debounced. However, debouncing introduces a risk of data loss if the component unmounts before the debounce fires.
**Action:** Always pair debounced persistence with `onUnmounted(() => debouncedFn.flush())` to ensure data integrity.
