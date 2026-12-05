import { BankApp } from './bank-app.js';

export function runProxyDemo(): void {
  BankApp.run();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runProxyDemo();
}
