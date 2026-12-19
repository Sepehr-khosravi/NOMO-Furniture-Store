
export type NomaUser = {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  createdAt: string;
};

type PendingRegistration = Omit<NomaUser, "id" | "createdAt">;

const USERS_KEY = "noma-users";
const SESSION_KEY = "noma-session";
const PENDING_KEY = "noma-pending-registration";

export const DEMO_VERIFICATION_CODE = "123456";

export function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    );
}

export function normalizePhone(value: string) {
  let phone = normalizeDigits(value).replace(/\D/g, "");

  if (phone.startsWith("0098")) {
    phone = `0${phone.slice(4)}`;
  } else if (phone.startsWith("98")) {
    phone = `0${phone.slice(2)}`;
  }

  return phone;
}

export function isValidPhone(phone: string) {
  return /^09\d{9}$/.test(normalizePhone(phone));
}

function readUsers(): NomaUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (user): user is NomaUser =>
        user &&
        typeof user.id === "string" &&
        typeof user.phoneNumber === "string" &&
        typeof user.firstName === "string" &&
        typeof user.lastName === "string"
    );
  } catch {
    return [];
  }
}

function saveUsers(users: NomaUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByPhone(phone: string) {
  const normalized = normalizePhone(phone);

  return readUsers().find(
    (user) => normalizePhone(user.phoneNumber) === normalized
  ) ?? null;
}

export function savePendingRegistration(
  data: PendingRegistration
) {
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(data));
}

export function getPendingRegistration(): PendingRegistration | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;

    const data: unknown = JSON.parse(raw);

    if (
      !data ||
      typeof data !== "object" ||
      !("firstName" in data) ||
      !("lastName" in data) ||
      !("phoneNumber" in data)
    ) {
      return null;
    }

    const pending = data as PendingRegistration;

    if (
      typeof pending.firstName !== "string" ||
      typeof pending.lastName !== "string" ||
      typeof pending.phoneNumber !== "string"
    ) {
      return null;
    }

    return pending;
  } catch {
    return null;
  }
}

export function clearPendingRegistration() {
  sessionStorage.removeItem(PENDING_KEY);
}

export function completeRegistration(
  data: PendingRegistration
): NomaUser {
  const existing = findUserByPhone(data.phoneNumber);

  if (existing) {
    throw new Error("با این شماره موبایل قبلاً حساب ساخته شده است.");
  }

  const user: NomaUser = {
    id: crypto.randomUUID(),
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    phoneNumber: normalizePhone(data.phoneNumber),
    createdAt: new Date().toISOString(),
  };

  const users = readUsers();
  users.push(user);
  saveUsers(users);

  return user;
}

export function createSession(user: NomaUser) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  window.dispatchEvent(new Event("noma-auth-updated"));
}

export function getCurrentUser(): NomaUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const session: unknown = JSON.parse(raw);

    if (
      !session ||
      typeof session !== "object" ||
      !("id" in session) ||
      typeof session.id !== "string"
    ) {
      return null;
    }

    return readUsers().find((user) => user.id === session.id) ?? null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);

  window.dispatchEvent(new Event("noma-auth-updated"));
}
