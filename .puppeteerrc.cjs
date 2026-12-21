const { join } = require('path');

/**
 * Keep Puppeteer's Chrome inside node_modules.
 *
 * Netlify restores node_modules from its build cache, and when it does,
 * npm skips Puppeteer's postinstall download. The default cache in
 * ~/.cache/puppeteer is not kept between builds, so Chrome went missing and
 * scripts/prerender.mjs silently skipped every page. Storing the browser next
 * to node_modules means it is cached and restored together with Puppeteer.
 *
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  cacheDirectory: join(__dirname, 'node_modules', '.cache', 'puppeteer'),
};
