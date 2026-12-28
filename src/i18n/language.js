import { createContext, useContext } from "react";
import id from "./id";
import en from "./en";

export const translations = { id, en };
export const LanguageContext = createContext(id);
export const useText = () => useContext(LanguageContext);

const storageKey = "acakTim.language";

export function readLanguage() {
  try {
    return localStorage.getItem(storageKey) === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The selected language still works for the current session.
  }
}
