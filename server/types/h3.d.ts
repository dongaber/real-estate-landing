import type { User } from '#auth-utils';

declare module 'h3' {
  interface H3EventContext {
    /** Администратор текущего запроса, выставляется в server/middleware/auth.ts */
    user?: User;
  }
}

export {};
