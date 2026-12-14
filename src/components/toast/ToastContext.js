import { createContext, useContext } from "react";

export const ToastContext = createContext(() => {});

/**
 * Returns the shared function that shows a success toast.
 * @returns {(message: string) => void}
 */
export const useToast = () => useContext(ToastContext);
