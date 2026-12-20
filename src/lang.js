import { createContext, useContext } from "react";
import { TEXT } from "./data/text.js";

export const LangContext = createContext("EN");

export const useLang = () => useContext(LangContext);

export const useText = () => TEXT[useContext(LangContext)];
