// Safe storage utility that gracefully handles cross-origin iframe security restrictions
const memoryStore: Record<string, string> = {};

export const safeStorage = {
  getItem: <T>(key: string, defaultValue: T): T => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const item = window.localStorage.getItem(key);
        if (item !== null) {
          try {
            return JSON.parse(item) as T;
          } catch {
            return defaultValue;
          }
        }
      }
    } catch {
      // In-memory fallback if localStorage is blocked by iframe cross-origin policy
      if (key in memoryStore) {
        try {
          return JSON.parse(memoryStore[key]) as T;
        } catch {
          return defaultValue;
        }
      }
    }
    return defaultValue;
  },

  setItem: (key: string, value: any): void => {
    try {
      const stringified = JSON.stringify(value);
      memoryStore[key] = stringified;
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, stringified);
      }
    } catch {
      // Storage access blocked; retained in memoryStore
    }
  },

  removeItem: (key: string): void => {
    try {
      delete memoryStore[key];
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Storage access blocked
    }
  }
};
