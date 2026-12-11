import DropDown from "@features/shared/Dropdown";
import { useTheme } from "@context/ThemeContext";

export default function ThemeSwitcher({...props}) {

    const { theme, changeTheme } = useTheme();

    return (
        <DropDown
            {...props}
            onChange={(e) => changeTheme(e.target.value)}
            value={theme}
            entries={[
                { value: "oled", name: " ⬛ OLED" },
                { value: "evo",  name: "🟦 Evolution" },
            ]}
        />
    )
}