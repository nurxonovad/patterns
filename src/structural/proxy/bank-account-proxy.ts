import { BankAccount } from './bank-account.interface.js';

/**
 * BankAccountProxy — haqiqiy bank hisobiga murojaat qilishdan oldin
 * foydalanuvchining avtorizatsiyasini (tizimga kirganligini) tekshiradi.
 * BankAccount interfeysini amalga oshiradi.
 */
export class BankAccountProxy implements BankAccount {
  private realAccount: BankAccount;
  private authenticated: boolean = false;
  private currentUser: string | null = null;

  // Foydalanuvchilar ma'lumotlar bazasi (mock autentifikatsiya uchun)
  private static readonly USERS_DB: Record<string, string> = {
    admin: 'admin123',
    shohnazar: 'secret2026',
    john_doe: 'password123',
  };

  /**
   * Konstruktor
   * @param realAccount Haqiqiy bank hisobi (RealBankAccount)
   */
  constructor(realAccount: BankAccount) {
    this.realAccount = realAccount;
  }

  /**
   * Foydalanuvchini autentifikatsiya qilish (tizimga kiritish)
   * @param username Foydalanuvchi logini
   * @param password Foydalanuvchi paroli
   * @returns Muvaffaqiyatli kirilsa true, aks holda false
   */
  public login(username: string, password: string): boolean {
    console.log(`[BankAccountProxy] Authentikatsiya jarayoni: "${username}" tizimga kirishga urinmoqda...`);

    if (BankAccountProxy.USERS_DB[username] && BankAccountProxy.USERS_DB[username] === password) {
      this.authenticated = true;
      this.currentUser = username;
      console.log(`[BankAccountProxy] Authentikatsiya muvaffaqiyatli! Xush kelibsiz, ${username}!`);
      return true;
    }

    console.log(`[BankAccountProxy] Authentikatsiya xatosi: Login yoki parol noto'g'ri! Kirish rad etildi.`);
    return false;
  }

  /**
   * Tizimdan chiqish (Logout)
   */
  public logout(): void {
    if (this.authenticated) {
      console.log(`[BankAccountProxy] Foydalanuvchi "${this.currentUser}" tizimdan chiqdi.`);
      this.authenticated = false;
      this.currentUser = null;
    } else {
      console.log(`[BankAccountProxy] Ogohlantirish: Hozirda hech kim tizimga kirmagan.`);
    }
  }

  /**
   * Foydalanuvchi tizimga kirgan yoki kirmaganligini tekshirish
   */
  public isAuthenticated(): boolean {
    return this.authenticated;
  }

  /**
   * Joriy foydalanuvchi nomini olish
   */
  public getCurrentUser(): string | null {
    return this.currentUser;
  }

  /**
   * Proxy orqali pul yechish:
   * 1. Har bir pul yechish urinishida xabar chiqariladi.
   * 2. Agar foydalanuvchi tizimga kirgan bo'lsa, pul yechishga ruxsat beriladi va haqiqiy hisobga yo'naltiriladi.
   * 3. Agar foydalanuvchi tizimga kirmagan bo'lsa, operatsiya taqiqlanadi.
   *
   * @param amount Yechilishi kerak bo'lgan mablag'
   * @returns Operatsiya muvaffaqiyatli yakunlansa true, aks holda false
   */
  public withdraw(amount: number): boolean {
    console.log(`\n[BankAccountProxy] >>> Pul yechish urinishi qayd etildi: $${amount.toFixed(2)} <<<`);

    // Avtorizatsiya tekshiruvi: foydalanuvchi tizimga kirganmi?
    if (!this.authenticated) {
      console.log(
        `[BankAccountProxy] [RAD ETILDI] Operatsiya taqiqlandi! ` +
        `Foydalanuvchi tizimga kirmagan. Pul yechish uchun avval tizimga kiring.`
      );
      return false;
    }

    console.log(
      `[BankAccountProxy] [RUXSAT BERILDI] Foydalanuvchi "${this.currentUser}" avtorizatsiyadan o'tgan. ` +
      `So'rov haqiqiy bank hisobiga (RealBankAccount) yo'naltirilmoqda...`
    );

    // Barcha tekshiruvlardan o'tgach, haqiqiy hisob chaqiriladi
    return this.realAccount.withdraw(amount);
  }

  /**
   * Balansni ko'rish (faqat tizimga kirgan foydalanuvchilar uchun)
   */
  public getBalance(): number {
    if (!this.authenticated) {
      console.log(`[BankAccountProxy] [RAD ETILDI] Balansni ko'rish uchun avval tizimga kiring.`);
      return -1;
    }
    return this.realAccount.getBalance();
  }
}
