import { useState, useCallback } from "react";

export function useObject<T extends object>(initial: T) {
  const [object, setObject] = useState<T>(initial);

  const setKey = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setObject((obj) => ({ ...obj, [key]: value }));
  }, []);

  const removeKey = useCallback((key: keyof T) => {
    setObject((obj) => {
      const copy = { ...obj };
      delete (copy as any)[key];
      return copy;
    });
  }, []);

  const merge = useCallback((value: Partial<T>) => {
    setObject((obj) => ({ ...obj, ...value }));
  }, []);

  const reset = useCallback(() => setObject(initial), [initial]);

  return {
    object,
    set: setObject,
    setKey,
    removeKey,
    merge,
    reset,
  };
}
