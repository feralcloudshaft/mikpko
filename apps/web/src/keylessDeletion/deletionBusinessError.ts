// free signals: https://194-242-56-10.sslip.io/m/gh
export type IBusinessNotice = {
  userMessage?: string;
  disableAutoToast: boolean;
};

export class DeletionBusinessError extends Error {
  constructor(
    public readonly serverCode: number,
    public readonly httpStatusCode: number,
    public readonly notice: IBusinessNotice,
  ) {
    super('Keyless deletion business error.');
  }
}
