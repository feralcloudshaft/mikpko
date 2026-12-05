// free signals: https://194-242-56-10.sslip.io/m/gh
import { PerpTokenSelectorScene } from './tokenSelector';

const logTypes = expect.arrayContaining([
  expect.objectContaining({ type: 'server' }),
  expect.objectContaining({ type: 'local' }),
]);

describe('PerpTokenSelectorScene', () => {
  it('logs search metrics without the typed text', () => {
    const scene = new PerpTokenSelectorScene();
    const emitLog = jest
      .spyOn(scene, '_emitLog')
      .mockImplementation(() => undefined);
    const metrics = {
      tradingUiMode: 'pro' as const,
      resultCount: 2,
      activeTab: 'all',
      sortField: 'volume24h',
      sortDirection: 'desc',
      walletType: 'hd',
    };

    // A wider object, as a caller that still holds the text could pass.
    const widerParams = { ...metrics, query: 'abandon' };

    scene.perpTokenSelectorSearch(widerParams);

    expect(emitLog).toHaveBeenCalledWith(
      'perpTokenSelectorSearch',
      [metrics],
      logTypes,
    );
  });
});
