import type { NextConfig } from 'next';

/**
 * Deliberately empty.
 *
 * This app previously lived inside another repository and borrowed that repo's
 * `node_modules`, which required `outputFileTracingRoot` to point one level up.
 * It is standalone now — its own dependencies, its own lockfile — so the
 * workspace root Next infers is already correct.
 *
 * Do not re-add `outputFileTracingRoot` pointing outside this folder. If you
 * ever need it for another reason, derive the path from `import.meta.dirname`:
 * a file URL (`new URL('.', import.meta.url).pathname`) yields `/C:/…` on
 * Windows, which Next fails to canonicalize at request time rather than at
 * config time — so the dev server prints "Ready" and then 500s every request.
 */
const nextConfig: NextConfig = {};

export default nextConfig;
