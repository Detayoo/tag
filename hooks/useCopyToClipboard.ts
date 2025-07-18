import { useCallback } from "react";

export const useCopyToClipboard = () => {
  const copy = useCallback(async (text: string) => {
    if (!navigator?.clipboard) {
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);

      return true;
    } catch (error) {
      return false;
    }
  }, []);

  return copy;
};