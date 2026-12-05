// free signals: https://194-242-56-10.sslip.io/m/gh
export interface IEncodedTxXrp {
  TransactionType: 'Payment';
  Account: string;
  Fee?: string;
  Amount: string;
  Destination: string;
  DestinationTag?: number;
  Flags?: number;
  Sequence?: number;
  LastLedgerSequence?: number;
  Memos?: IXrpMemoField[];
}

export type IDecodedTxExtraXrp = {
  destinationTag?: number;
  lastLedgerSequence?: number;
  ledgerIndex?: number;
};

export interface IXrpMemoField {
  Memo: {
    MemoData?: string;
    MemoType?: string;
    MemoFormat?: string;
  };
}
