## 2024-10-18 - Debounced Watchers and Reset Logic
**Learning:** When using debounced functions in Vue watchers to persist state, a "Reset" action that updates the watched ref can lead to race conditions or delayed overwrites. The debounce timer might still be running when the reset logic finishes.
**Action:** In reset functions, explicitly `.cancel()` any pending debounced calls and manually synchronize the target state (e.g., configuration) to ensure immediate consistency and prevent old debounced values from overwriting the reset state.
