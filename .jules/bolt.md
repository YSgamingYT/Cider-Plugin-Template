## 2024-10-18 - Cider Plugin Environment Dependency
**Learning:** Cider plugins using `@ciderapp/pluginkit` require global variables like `__PLUGINSYS__` to be defined, which are provided by the Cider application runtime.
**Action:** When verifying frontend components that depend on `pluginkit`, mock these globals or expect initialization failures in a standalone browser environment.
