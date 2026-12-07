// Writes dist/build.txt with the commit that was built (WP1B).
// Netlify sets COMMIT_REF during its builds; locally the file says "local".
// The IndexNow workflow polls https://mulfinger.com/build.txt until it shows the pushed commit,
// so it only notifies search engines once the new version is actually live.
import { writeFileSync } from 'node:fs';
writeFileSync(new URL('../dist/build.txt', import.meta.url), `${process.env.COMMIT_REF || 'local'}\n`);
