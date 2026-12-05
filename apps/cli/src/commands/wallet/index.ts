// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { registerWalletAddressCommand } from './wallet-address';
import { registerWalletAddressTypesCommand } from './wallet-address-types';

import type { Command } from 'commander';

export function registerWalletCommands(program: Command): void {
  const wallet = program.command('wallet').description('Wallet address tools');

  registerWalletAddressTypesCommand(wallet);
  registerWalletAddressCommand(wallet);
}
