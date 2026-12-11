import LanguageSwitcher from "@features/localisation/LanguageSwitcher";
import ThemeSwitcher from "@features/theme/ThemeSwitcher";

export default function AppSettings() {

    return(
        <div className="flex flex-1 gap-4 flex-col">
            <LanguageSwitcher />        

            <ThemeSwitcher />
        </div>
    )
}