import { BankAccount } from './bank-account.interface.js';

/**
 * RealBankAccount — pul yechish operatsiyasini bajaradigan haqiqiy bank hisobi.
 * BankAccount interfeysini amalga oshiradi.
 */
export class RealBankAccount implements BankAccount {
  private accountNumber: string;
  private accountHolder: string;
  private balance: number;

  constructor(accountNumber: string, accountHolder: string, initialBalance: number = 0) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this.balance = initialBalance;
  }

  /**
   * Haqiqiy hisobdan pul yechish operatsiyasi
   * @param amount Yechilishi kerak bo'lgan mablag'
   * @returns Operatsiya muvaffaqiyatli yakunlansa true, aks holda false
   */
  public withdraw(amount: number): boolean {
    console.log(`[RealBankAccount] Hisobdan ($${amount}) pul yechish operatsiyasi bajarilmoqda...`);

    if (amount <= 0) {
      console.log(`[RealBankAccount] Xatolik: Noto'g'ri summa kiritildi ($${amount}). Pul miqdori 0 dan katta bo'lishi kerak.`);
      return false;
    }

    if (this.balance >= amount) {
      this.balance -= amount;
      console.log(
        `[RealBankAccount] Muvaffaqiyatli! Hisob raqami: ${this.accountNumber} (${this.accountHolder}), ` +
        `Yechilgan mablag': $${amount.toFixed(2)}, Qolgan balans: $${this.balance.toFixed(2)}`
      );
      return true;
    } else {
      console.log(
        `[RealBankAccount] Xatolik: Mablag' yetarli emas! ` +
        `Talab qilingan: $${amount.toFixed(2)}, Mavjud balans: $${this.balance.toFixed(2)}`
      );
      return false;
    }
  }

  /**
   * Hisob balansini qaytaradi
   */
  public getBalance(): number {
    return this.balance;
  }

  /**
   * Hisob raqamini qaytaradi
   */
  public getAccountNumber(): string {
    return this.accountNumber;
  }

  /**
   * Hisob egasini qaytaradi
   */
  public getAccountHolder(): string {
    return this.accountHolder;
  }
}
