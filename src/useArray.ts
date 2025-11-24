import { useState, useCallback } from "react";

export function useArray<T>(initial: T[] = []) {
  const [array, setArray] = useState<T[]>(initial);

  const push = useCallback((item: T) => {
    setArray((arr) => [...arr, item]);
  }, []);

  const remove = useCallback((index: number) => {
    setArray((arr) => arr.filter((_, i) => i !== index));
  }, []);

  const update = useCallback((index: number, value: T) => {
    setArray((arr) => arr.map((item, i) => (i === index ? value : item)));
  }, []);

  const clear = useCallback(() => setArray([]), []);

  return {
    array,
    set: setArray,
    push,
    remove,
    update,
    clear,
  };
}
