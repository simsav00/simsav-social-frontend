import { createContext, useContext, useState, useEffect } from "react";
import { getMe } from "@api/Auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [meLoading, setMeLoading] = useState(true);

    useEffect(() => {
        const assignUser = async () => {

            try{
                setMeLoading(true);

                const json = await getMe();

                if(json?.status === 200 && json?.data) {
                    console.log("This runs");
                    setUser(json.data);
                }
            }
            catch(err){
                console.error(err);
            }
            finally{
                setMeLoading(false);
            }
        }

        assignUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, meLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};