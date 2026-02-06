import translations from "../../public/translations.json";//TODO: use backend gd later
import { useCallback } from "react";
export default function useTranslate() {
    return useCallback((key) => translations[key], []);
}