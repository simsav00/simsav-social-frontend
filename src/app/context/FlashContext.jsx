import { createContext, useContext, useState } from "react";

const FlashContext = createContext(null);

export const FlashProvider = ({ children }) => {

    const [flash, setFlash] = useState(null);

    const showFlash = (message, duration = 4000) => {

        setFlash(message);

        setTimeout(() => {
            setFlash(null);
        }, duration);
    }

    return(
        <FlashContext.Provider value={{ showFlash }}>
            <div className={`${flash ? "opacity-100 visible" : "opacity-0 invisible"} 
                               fixed inset-0 z-50 pt-20 bg-backdrop flex justify-center transition-all duration-200
                `}
                 onClick={() => setFlash(null)}>
                <div 
                    onKeyDown={(e) => { if(e.key === "Escape") setFlash(null) }}
                    className={`${flash ? "translate-y-0" : "-translate-y-8"} transition-all duration-300 
                                           p-3 bg-surface border-2 border-solid border-surface-2 w-max h-max rounded-lg 
                    `}>
                    {flash}
                </div>
            </div>

            {children}
        </FlashContext.Provider>
    )
}

export const useFlash = () => useContext(FlashContext);
