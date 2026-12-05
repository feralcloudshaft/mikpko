// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Catch evaluation inside a Metro module factory before the outer require can report it as fatal.
export const loadResult = (() => {
  try {
    const { LightweightChart } =
      require('./LightweightChart.native') as typeof import('./LightweightChart.native');
    return { chart: LightweightChart };
  } catch (error) {
    return { error };
  }
})();
