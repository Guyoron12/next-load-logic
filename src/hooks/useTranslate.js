import translations from "@/public/translations.json";
import { useCallback } from "react";
export default function useTranslate() {
    return useCallback((key) => translations[key], []);
}