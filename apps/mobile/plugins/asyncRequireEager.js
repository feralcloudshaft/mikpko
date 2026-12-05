// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const asyncRequire = require('metro-runtime/src/modules/asyncRequire');

// Preserve the async boundary used by the split wrapper for circular imports.
module.exports = Object.assign(async (moduleId, paths) => {
  await Promise.resolve();
  return asyncRequire(moduleId, paths);
}, asyncRequire);
