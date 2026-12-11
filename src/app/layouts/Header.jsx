import { useTranslation } from "react-i18next";
import AppSettings from "@pages/AppSettings";
import SmallText from "@features/shared/SmallText";
import IconButton from "@features/shared/IconButton";
import {useDialogue} from "@context/DialogueContext";
import { Link } from "react-router-dom";

export default function Header({ topTitle, bottomTitle, logo }) {

    const { t } = useTranslation();
    const {setDialogue} = useDialogue();

    return(
        <header className="fixed z-40 left-0 right-0 top-0 px-6 bg-surface border-b-2 border-surface-2 border-solid shadow-2xl">
            <nav className=" mx-auto w-full max-w-[100rem] flex justify-between items-center">
                <Link to="/" className="flex items-center gap-3">
                    <img src={logo} className="w-16" alt={`${topTitle} logo.`} />
                    <div className="flex flex-col text-xl leading-4">
                        <span>{topTitle}</span>
                        {bottomTitle && <span>{bottomTitle}</span>}
                    </div>
                    <SmallText>MVP v1.0.0</SmallText>
                </Link>

                <div>
                    <IconButton
                        as="button"
                        icon="Cog"
                        pack="solid"
                        onClick={() => setDialogue({ width: 32, title: (t) => t("appSettingsTitle"), content: () => <AppSettings/> })}
                        aria-label={t("menuSettings")}
                    />
                </div>
            </nav>
        </header>
    )
}