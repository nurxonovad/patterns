/**
 * BankAccount interfeysi
 * Pul yechish operatsiyasini aniqlaydi.
 */
export interface BankAccount {
  /**
   * Hisobdan ko'rsatilgan miqdorda pul yechish
   * @param amount Yechilishi kerak bo'lgan summa (double / number)
   * @returns Operatsiya muvaffaqiyatli bajarilganligi
   */
  withdraw(amount: number): boolean;

  /**
   * Joriy hisob balansini olish
   */
  getBalance(): number;
}
