import AuthTemplate from  "@features/auth/AuthTemplate";
import InputField from    "@features/shared/InputField";
import { validateRegister } from "@services/Auth";
import { useNavigate } from "react-router-dom";
import { useFlash } from "@context/FlashContext";
import logo from "/logo/logo-96.webp";
import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSubmit } from "@hooks/useSubmit";
import { TurnstileField } from "@features/auth/TurnstileField";
import { useAuth } from "@context/AuthContext";
export default function Register() {

  const navigate = useNavigate();
  const { user } = useAuth();
  
  if (user) { navigate("/", { replace: true }); }
  
  const { showFlash } = useFlash();
  const {t} = useTranslation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const turnstileRef = useRef(null);

  const { submit, loading, error, setError } = useSubmit({
    action: async () => {
      const token = turnstileRef.current?.getResponse();

      if (!token) {
        throw new Error("turnstileHasntVerified"); return;
      }

      return await validateRegister(username, password, confirmPassword, token);
    },
    onSuccess: (register) => {
      if(register?.success) {
        showFlash(t("registerSuccess"));
        navigate("/login", { replace: true });
      }
    },
  });

  const handleRegister = async (e) => {
    await submit(e);
    turnstileRef.current?.reset();
  }

  return (
    <AuthTemplate
      formProps={{
        onSubmit: handleRegister,
        errorMessage: error,
      }}
      logo={logo}
      heading={t("registerHeading")}
      subheading={t("registerSubheading")}
      footerText={{
        text: t("registerFooterText"),
        link: "/login",
        textLink: t("registerFooterLinkText"),
      }}
      >

        <InputField
          id="username"
          type="text"
          icon="User"
          placeholder={t("registerUsernamePlaceholder")}
          onClick={() => setError("")}
          onChange={(e) => setUsername(e.target.value)}
          value={username}
        />

        <InputField
          id="password"
          type="password"
          icon="Lock"
          placeholder={t("registerPasswordPlaceholder")}
          onClick={() => setError("")}
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />

        <InputField
          id="confirmPassword"
          type="password"
          icon="LockOpen"
          placeholder={t("registerConfirmPasswordPlaceholder")}
          onClick={() => setError("")}
          onChange={(e) => setConfirmPassword(e.target.value)}
          value={confirmPassword}
        />

        <TurnstileField
          ref={turnstileRef}
        />

        <InputField
          id="Register"
          type="submit"
          value={loading ? t("pleaseWait") : t("registerButton")}
        />
    </AuthTemplate>
  );
}
