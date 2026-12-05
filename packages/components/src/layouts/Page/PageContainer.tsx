// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useContext, useMemo } from 'react';

import { ScrollView } from '../ScrollView';

import { BasicPage } from './BasicPage';
import { PageContext } from './PageContext';
import { BasicPageFooter } from './PageFooter';
import { PageOverlayOwner } from './PageOverlayOwner';

import type { IPageProps } from './type';

export function PageContainer({
  children,
  fullPage,
  testID,
  backgroundColor,
  directFooter,
}: IPageProps) {
  const { scrollEnabled, scrollProps } = useContext(PageContext);

  return useMemo(
    () => (
      <PageOverlayOwner>
        <BasicPage
          fullPage={fullPage}
          testID={testID}
          backgroundColor={backgroundColor}
        >
          {scrollEnabled ? (
            <ScrollView {...scrollProps}>{children}</ScrollView>
          ) : (
            children
          )}
          <BasicPageFooter directProps={directFooter} />
        </BasicPage>
      </PageOverlayOwner>
    ),
    [
      fullPage,
      testID,
      backgroundColor,
      scrollEnabled,
      scrollProps,
      children,
      directFooter,
    ],
  );
}
