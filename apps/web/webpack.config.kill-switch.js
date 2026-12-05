// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
require('../../development/env');

const webConfig = require('../../development/webpack/webpack.web.config');

module.exports = webConfig({ basePath: __dirname });
