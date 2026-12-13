// Demo kirish: haqiqiy tizimda login server tomonida tekshiriladi.
const USERS = { sotuvchi: '1234', dispetcher: '1234', jasur: '1234', dilnoza: '1234' };

export function login(name, pass, users = USERS) {
  const user = String(name ?? '').trim().toLowerCase();
  if (!user || !pass) return { ok: false, reason: 'Login va parolni kiriting.' };
  if (users[user] !== pass) return { ok: false, reason: 'Login yoki parol noto‘g‘ri.' };
  return { ok: true, user };
}
