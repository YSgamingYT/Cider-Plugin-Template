## 2024-10-18 - Cider Plugin Verification
**Learning:** Visual verification of Cider plugins in a standalone Vite environment is difficult because the plugins depend on the host application exposing global variables (like `__PLUGINSYS__`) and APIs.
**Action:** When working on Cider plugins, rely on code analysis and build verification unless a robust mock environment is available.
