import DropDown from "@features/shared/Dropdown";
import { useTranslation } from "react-i18next"

export default function LanguageSwitcher({...props}) {

    const { i18n } = useTranslation();

    const handleLangChange = (e) => {
        localStorage.setItem("lang", e.target.value);
        i18n.changeLanguage(e.target.value);
    }

    return (
        <DropDown
            {...props}
            onChange={handleLangChange}
            value={i18n.language}
            entries={[
                { value: "en", name: " 🇬🇧 English (International)" },
                { value: "EModEng", name: " 🇬🇧 English (Shakespearean)"},
                { value: "id", name: " 🇮🇩 Bahasa Indonesia" },
                { value: "my", name: " 🇲🇾 Bahasa Melayu" },
                { value: "tr", name: " 🇹🇷 Türkçe" },
            ]}
        />
    )
}