const USERS_KEY = "gym_pro_mock_users";
const SESSION_KEY = "gym_pro_mock_session";

const defaultUsers = [
  {
    id: "admin-demo",
    fullName: "Admin GYM PRO",
    email: "admin@gympro.vn",
    phone: "0900000000",
    password: "admin123",
    role: "admin",
  },
  {
    id: "member-demo",
    fullName: "Lê Minh Hoàng",
    email: "member@gympro.vn",
    phone: "0901234567",
    password: "member123",
    role: "member",
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeRole(role) {
  return role === "admin" ? "admin" : "member";
}

function toSession(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: normalizeRole(user.role),
  };
}

export function getUsers() {
  const users = readJson(USERS_KEY, []);
  const missingDefaults = defaultUsers.filter((defaultUser) => {
    return !users.some((user) => user.email?.toLowerCase() === defaultUser.email);
  });

  return [...missingDefaults, ...users];
}

export function getHomePathByRole(role) {
  return normalizeRole(role) === "admin" ? "/admin" : "/member";
}

export function getSession() {
  const session = readJson(SESSION_KEY, null);
  return session ? { ...session, role: normalizeRole(session.role) } : null;
}

export function isAuthenticated() {
  return Boolean(getSession());
}

export function loginUser({ identifier, password }) {
  const trimmedIdentifier = identifier.trim();
  const normalizedIdentifier = trimmedIdentifier.toLowerCase();
  const user = getUsers().find((item) => {
    return item.email.toLowerCase() === normalizedIdentifier || item.phone === trimmedIdentifier;
  });

  if (!user || user.password !== password) {
    return { ok: false, message: "Email/số điện thoại hoặc mật khẩu không đúng." };
  }

  const session = toSession(user);
  writeJson(SESSION_KEY, session);
  return { ok: true, user: session };
}

export function registerUser({ fullName, email, phone, password, role = "member" }) {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPhone = phone.trim();
  const users = getUsers();
  const duplicated = users.some((user) => {
    return user.email.toLowerCase() === normalizedEmail || user.phone === normalizedPhone;
  });

  if (duplicated) {
    return { ok: false, message: "Email hoặc số điện thoại đã tồn tại." };
  }

  const user = {
    id: `user-${Date.now()}`,
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: normalizedPhone,
    password,
    role: normalizeRole(role),
  };

  const customUsers = readJson(USERS_KEY, []);
  writeJson(USERS_KEY, [user, ...customUsers]);

  const session = toSession(user);
  writeJson(SESSION_KEY, session);

  return { ok: true, user: session };
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
