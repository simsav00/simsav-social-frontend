import { createContext, useContext, useState } from "react";
import FluentCard from "@features/shared/FluentCard"
import { XCircle } from "@boxicons/react";
import { useTranslation } from "react-i18next";

const DialogueContext = createContext(null);

export const DialogueProvider = ({ children }) => {

    const { t } = useTranslation();

    const [dialogue, setDialogue] = useState(null);
    
    return(
        <DialogueContext.Provider value={{ dialogue, setDialogue }}>

            <div className={`${dialogue ? "visible opacity-100" : "invisible opacity-0"} 
                            fixed z-30 inset-0 grid place-items-center bg-backdropDark transition-all duration-100
                `}
                 onClick={() => setDialogue(null)}
                 role="dialog"
            >

                <FluentCard className={`${dialogue ? "translate-y-0" : "-translate-y-8"} 
                                        flex flex-col gap-4 min-h-4 h-max
                                        duration-300 p-3 m-4
                            `} 
                            onClick={(e) => e.stopPropagation()}
                            addPadding={false}
                            style={{ width: `min(${dialogue && !dialogue?.width ? 48 : dialogue?.width}rem, calc(100% - 2rem))` }}
                >
                    <header className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">
                            {typeof dialogue?.title === "function" ? dialogue.title(t) : dialogue?.title}
                        </h2>

                        <button aria-label="Close dialogue." className="text-4xl active:bg-surface-3 rounded-full" onClick={() => setDialogue(null)}>
                            <XCircle/>
                        </button>
                    </header>

                    <div>
                        {typeof dialogue?.content === "function" ? dialogue.content() : dialogue?.content}
                    </div>
                </FluentCard>
            </div>

            {children}
        </DialogueContext.Provider>
    )
}

export const useDialogue = () => useContext(DialogueContext);