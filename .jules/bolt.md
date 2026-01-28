## 2025-10-26 - Debounce Configuration Persistence
**Learning:** Binding UI sliders directly to persisted configuration (`useConfig`) causes excessive I/O and performance degradation during rapid input events (like dragging).
**Action:** Decouple the UI state from the persisted state. Update the UI/Audio immediately for responsiveness, but debounce the write to the configuration storage. Ensure to `flush` on unmount and `cancel` on manual resets to maintain data integrity.
