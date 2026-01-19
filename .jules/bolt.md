# Bolt's Journal

## 2024-05-22 - Audio Control Performance
**Learning:** Updating audio engine playback rate and persisting configuration on every pixel of a slider drag event causes excessive processing and potential audio artifacts.
**Action:** Always throttle or debounce high-frequency events like slider dragging when they trigger expensive side effects (audio engine calls, disk writes).
