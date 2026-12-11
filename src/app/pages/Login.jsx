import AuthTemplate from "@features/auth/AuthTemplate";
import InputField from "@features/shared/InputField";
import { validateLogin } from "@services/Auth";
import { getMe } from "@api/Auth";
import { useAuth } from "@context/AuthContext";
import { useNavigate } from "react-router-dom";
import logo from "/logo/logo-96.webp";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { TurnstileField } from "@features/auth/TurnstileField";
import { useSubmit } from "@hooks/useSubmit";

export default function Login() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (user) { navigate("/", { replace: true }); }

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const turnstileRef = useRef(null);

  const { submit, loading, error, setError } = useSubmit({
    action: async () => {
      const token = turnstileRef.current?.getResponse();

      if (!token) {  
        throw new Error("turnstileHasntVerified"); return;
      }

      return validateLogin(username, password, token);
    },
    onSuccess: async (login) => {
      if (login?.status !== 200) return;

      const me = await getMe();

      if (me?.success) {
        console.log(me.data);
        setUser(me.data);
        navigate("/", { replace: true });
      }
    },
  });
  
  const handleLogin = async (e) => {
    await submit(e);
    turnstileRef.current?.reset();
  };

  return (
    <AuthTemplate
      formProps={{
        onSubmit: handleLogin,
        errorMessage: error,
      }}
      logo={logo}
      heading={t("loginHeading")}
      subheading={t("loginSubheading")}
      footerText={{
        text: t("loginFooterText"),
        link: "/register",
        textLink: t("loginFooterLinkText"),
      }}
    >
      <InputField
        id="username"
        icon="User"
        type="text"
        placeholder={t("loginUsernamePlaceholder")}
        onClick={() => setError("")}
        onChange={(e) => setUsername(e.target.value)}
        value={username}
      />

      <InputField
        id="password"
        icon="LockOpen"
        type="password"
        placeholder={t("loginPasswordPlaceholder")}
        onClick={() => setError("")}
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />

      <TurnstileField
        ref={turnstileRef}
      />

      <InputField
        id="login"
        type="submit"
        value={loading ? t("pleaseWait") : t("loginButton")}
      />
    </AuthTemplate>
  );
}
