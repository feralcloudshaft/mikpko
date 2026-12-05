#!/usr/bin/env node
// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh

const { loadLocalSettings } = require('./central');
const { runAdd, print } = require('./i18n-workflow');

if (require.main === module) {
  loadLocalSettings();
  runAdd()
    .then(print)
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}
