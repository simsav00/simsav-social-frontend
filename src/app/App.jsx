import { Outlet } from "react-router-dom";
import logo96 from "/logo/logo-96.webp";
import Layout from "./layouts/Layout";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function App() {
    const location = useLocation();
    const { t } = useTranslation();
    
    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, [location.pathname]);

    return (
        <> 
            <a 
                href="#main" 
                className="sr-only focus:not-sr-only absolute top-4 left-4 z-50 p-4 bg-blue-700 text-white rounded shadow-md"
            >
                {t("skipToMainContent")}
            </a>

            <Layout headerProps={{ topTitle: "simsav", bottomTitle: "social", logo: logo96 }} />

            <main id="main" tabIndex="-1" className="focus:outline-none pb-[26rem] ">
                <Outlet/>
            </main>
        </>  
    );
}