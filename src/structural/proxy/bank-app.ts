import { RealBankAccount } from './real-bank-account.js';
import { BankAccountProxy } from './bank-account-proxy.js';
import { BankAccount } from './bank-account.interface.js';

/**
 * BankApp — dasturni ishga tushiradi va tizim ishini tekshiradi.
 */
export class BankApp {
  public static run(): void {
    console.log('================================================================');
    console.log('🏦 Bank Hisobiga Kirishni Boshqarish Tizimi (Proxy Pattern Demo)');
    console.log('================================================================\n');

    // 1. Haqiqiy bank hisobi (RealBankAccount) yaratiladi
    const realAccount = new RealBankAccount('UZ88001234567890', 'Shohnazar Abdusalomov', 1000.0);
    console.log(`[BankApp] Haqiqiy hisob ochildi:`);
    console.log(`  - Hisob raqami: ${realAccount.getAccountNumber()}`);
    console.log(`  - Hisob egasi:  ${realAccount.getAccountHolder()}`);
    console.log(`  - Boshlang'ich balans: $${realAccount.getBalance().toFixed(2)}\n`);

    // 2. BankAccountProxy yaratiladi (barcha operatsiyalar Proxy orqali bajarilishi shart)
    const proxyAccount = new BankAccountProxy(realAccount);

    // BankAccount interfeysi orqali murojaat qilishni ko'rsatish
    const bankAccount: BankAccount = proxyAccount;

    console.log('----------------------------------------------------------------');
    console.log('Holat 1: Foydalanuvchi tizimga kirmagan holatda pul yechish');
    console.log('----------------------------------------------------------------');
    console.log(`Foydalanuvchi tizimga kirganmi? -> ${proxyAccount.isAuthenticated()}`);
    const res1 = bankAccount.withdraw(200.0);
    console.log(`Natija: ${res1 ? '✅ MUVAFFAQIYATLI' : '❌ TAQIQLANDI (Kutilgan natija)'}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 2: Noto\'g\'ri parol bilan tizimga kirishga urinish');
    console.log('----------------------------------------------------------------');
    proxyAccount.login('shohnazar', 'xato_parol_123');
    const res2 = bankAccount.withdraw(200.0);
    console.log(`Natija: ${res2 ? '✅ MUVAFFAQIYATLI' : '❌ TAQIQLANDI (Kutilgan natija)'}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 3: To\'g\'ri login va parol bilan tizimga kirish (Authentikatsiya)');
    console.log('----------------------------------------------------------------');
    const loginOk = proxyAccount.login('shohnazar', 'secret2026');
    console.log(`Foydalanuvchi tizimga kirganmi? -> ${proxyAccount.isAuthenticated()}`);
    console.log(`Kirish muvaffaqiyati: ${loginOk ? '✅ Ha' : '❌ Yo\'q'}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 4: Tizimga kirgandan so\'ng pul yechish ($300.00)');
    console.log('----------------------------------------------------------------');
    const res3 = bankAccount.withdraw(300.0);
    console.log(`Natija: ${res3 ? '✅ MUVAFFAQIYATLI' : '❌ XATOLIK'}`);
    console.log(`Joriy balans (Proxy orqali): $${proxyAccount.getBalance().toFixed(2)}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 5: Tizimga kirgan holda yana pul yechish ($250.00)');
    console.log('----------------------------------------------------------------');
    const res4 = bankAccount.withdraw(250.0);
    console.log(`Natija: ${res4 ? '✅ MUVAFFAQIYATLI' : '❌ XATOLIK'}`);
    console.log(`Joriy balans (Proxy orqali): $${proxyAccount.getBalance().toFixed(2)}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 6: Balansdan ortiqcha pul yechishga urinish ($1000.00)');
    console.log('----------------------------------------------------------------');
    const res5 = bankAccount.withdraw(1000.0);
    console.log(`Natija: ${res5 ? '✅ MUVAFFAQIYATLI' : '❌ MABLAG\' YETARLI EMAS (Kutilgan xatolik)'}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 7: Tizimdan chiqish (Logout)');
    console.log('----------------------------------------------------------------');
    proxyAccount.logout();
    console.log(`Foydalanuvchi tizimga kirganmi? -> ${proxyAccount.isAuthenticated()}\n`);

    console.log('----------------------------------------------------------------');
    console.log('Holat 8: Chiqib ketgandan keyin qayta pul yechishga urinish ($100.00)');
    console.log('----------------------------------------------------------------');
    const res6 = bankAccount.withdraw(100.0);
    console.log(`Natija: ${res6 ? '✅ MUVAFFAQIYATLI' : '❌ TAQIQLANDI (Kutilgan natija)'}\n`);

    console.log('================================================================');
    console.log('🎉 Proxy Pattern demonstratsiyasi muvaffaqiyatli yakunlandi!');
    console.log('================================================================');
  }
}

// Skript to'g'ridan-to'g'ri chaqirilganda ishga tushirish
if (import.meta.url === `file://${process.argv[1]}`) {
  BankApp.run();
}
