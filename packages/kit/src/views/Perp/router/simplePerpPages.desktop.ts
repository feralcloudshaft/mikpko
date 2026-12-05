// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useEffect } from 'react';

import { useIsFocused } from '@react-navigation/native';

import useAppNavigation from '../../../hooks/useAppNavigation';

function UnavailableSimplePerpPage() {
  const focused = useIsFocused();
  const navigation = useAppNavigation();
  useEffect(() => {
    if (focused) navigation.popStack();
  }, [focused, navigation]);
  return null;
}

export function PerpSimpleLayout() {
  return null;
}

export const MobilePerpSimpleMarketPage = UnavailableSimplePerpPage;
export const MobilePerpSimpleOrderPage = UnavailableSimplePerpPage;
