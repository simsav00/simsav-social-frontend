import { Link } from "react-router-dom";
import IconButton from "@features/shared/IconButton";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function BottomNav() {

    const {t} = useTranslation();

    const urls = [
        { url: "/all",      icon: "HomeAlt2"  , label: t("menuHome") }, 
        { url: "/user/all", icon: "Group"     , label: t("menuUsers") },
        { url: "/new",      icon: "PlusSquare", label: t("menuNewPost") },
        { url: "/userarea", icon: "User"      , label: t("menuUserArea") },
    ];

    return(
        <aside className="fixed bottom-0 left-0 right-0 w-full flex bg-surface border-t-2 border-surface-2 border-solid">
            {urls.map(({ url, label, icon: Icon}, idx) => (

                <IconButton
                    aria-label={label}
                    key={idx}
                    pack={useLocation().pathname === url ? "filled" : "solid"}
                    as={Link}
                    to={url}
                    icon={Icon}
                    iconSize={2}
                    className="flex flex-1 hover:bg-surface-3 py-3"
                />
            ))}
        </aside>
    )
}