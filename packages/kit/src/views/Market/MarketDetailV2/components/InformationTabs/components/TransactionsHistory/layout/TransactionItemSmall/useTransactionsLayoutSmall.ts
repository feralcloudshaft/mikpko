// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const useTransactionsLayoutSmall = () => {
  const styles = {
    time: {
      width: '20%',
    },
    amount: {
      width: '55%',
      textAlign: 'center' as const,
    },
    price: {
      width: '25%',
      textAlign: 'right' as const,
    },
  };

  return { styles };
};
