const AUTH_KEY = 'sfp_user';

export const loginUser = (user, rememberMe) => {
  const userData = JSON.stringify(user);
  if (rememberMe) {
    localStorage.setItem(AUTH_KEY, userData);
  } else {
    sessionStorage.setItem(AUTH_KEY, userData);
  }
};

export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
};

export const getCurrentUser = () => {
  const localData = localStorage.getItem(AUTH_KEY);
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (e) {
      localStorage.removeItem(AUTH_KEY);
    }
  }

  const sessionData = sessionStorage.getItem(AUTH_KEY);
  if (sessionData) {
    try {
      return JSON.parse(sessionData);
    } catch (e) {
      sessionStorage.removeItem(AUTH_KEY);
    }
  }

  return null;
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};
