// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const babelTools = require('../../development/babelTools');

module.exports = babelTools.normalizeConfig({
  platform: babelTools.developmentConsts.platforms.web,
  config: {
    presets: [
      [
        'babel-preset-expo',
        { web: { unstable_transformProfile: 'hermes-canary' } },
      ],
    ],
    plugins: ['react-native-worklets/plugin'],
  },
});
