/**
 * Single seam onto vite-plugin-pwa's virtual module. Importing it in exactly
 * one place keeps the build-time-only `virtual:` specifier out of the rest of
 * the app, and lets tests mock this file instead of a module that only exists
 * once the plugin has run.
 */
export { useRegisterSW } from 'virtual:pwa-register/react';
