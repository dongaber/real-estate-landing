declare module '#auth-utils' {
  interface User {
    id: number;
    login: string;
  }

  interface UserSession {
    loggedInAt: number;
  }
}

export {};
