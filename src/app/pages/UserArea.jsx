import UserTemplate from "@features/user/UserTemplate";
import { useAuth } from "@context/AuthContext";
import { useTranslation } from "react-i18next";
import FormCard from "@features/shared/FormCard";
import InputField from "@features/shared/InputField";
import FluentCard from "@features/shared/FluentCard";
import {  useState,useEffect } from "react";
import { useFlash } from "@context/FlashContext"
import Button from "@features/shared/Button";
import { validateAlterPassword, validateAlterBio, validateAlterAvatar }  from "@services/User";
import { logout } from "@api/Auth";
import { useNavigate } from "react-router-dom";
import { useSubmit } from "@hooks/useSubmit";

const AlterPassword = ({ t, showFlash }) => {

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { submit, setError, error, loading } = useSubmit({
    action: async () => await validateAlterPassword(oldPassword, newPassword, confirmPassword),
    onSuccess: (result) => {
      if(result?.success) {
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        showFlash(t("userAlterPwdSuccess"));
      }
    },
  });

  const handleAlterPassword = async (e) => {
    await submit(e);
  }

  return(
      <FormCard
        onSubmit={handleAlterPassword}
        errorMessage={error}
        autoComplete={false}
      >
        <InputField
          icon="Lock"
          id="oldPwd"
          type="textarea"
          rows="1"
          placeholder={t("userPwdOldPlaceholder")}
          onChange={(e) => setOldPassword(e.target.value)}
          onClick={() => setError("")}
          value={oldPassword}
        />

        <InputField
          icon="LockOpen"
          id="newPwd"
          type="textarea"
          rows="1"
          placeholder={t("userPwdNewPlaceholder")}
          onChange={(e) => setNewPassword(e.target.value)}
          onClick={() => setError("")}
          value={newPassword}
        />

        <InputField
          icon="LockOpen"
          id="cfmPwd"
          type="textarea"
          rows="1"
          placeholder={t("userPwdConfirmPlaceholder")}
          onChange={(e) => setConfirmPassword(e.target.value)}
          onClick={() => setError("")}
          value={confirmPassword}
        />

        <InputField
          id="submitAlterPwd"
          type="submit"
          value={loading ? t("pleaseWait") : t("userPwdSubmitValue")}
        />
      </FormCard>
  )
}

const AlterAvatar = ({ t, showFlash, onAvatarSuccess }) => {

  const [avatar, setAvatar] = useState(null);

  const { submit, error, setError, loading } = useSubmit({
    action: async () => await validateAlterAvatar(avatar),
    onSuccess: (result) => {
      if(result?.success) {
        setAvatar(null);
        showFlash(t("userAlterAvatarSuccess"));
        onAvatarSuccess?.();
      }
    },
  })

  const handleAlterAvatar = async (e) => {
    await submit(e);
  }

  return(
    <FormCard 
      errorMessage={error}
      onSubmit={handleAlterAvatar}
      autoComplete={false}
    >
      <InputField
        id="avFile"
        icon="UserSquare"
        type="file"
        onChange={(e) => setAvatar(e.target.files[0])}
        onClick={() => setError("")}
        accept="image/*"
      />

      <InputField
        id="avSubmit"
        type="submit"
        onClick={() => setError("")}
        value={loading ? t("pleaseWait") : t("saveChanges")}
      />

    </FormCard>
  )
}

const AlterBio = ({ t, showFlash, currentBio }) => {

  const [bio, setBio] = useState("");

  useEffect(() => {
    if(currentBio) {
      setBio(currentBio);
    }
  }, []);
  
  const { submit, error, setError, loading } = useSubmit({
    action: async () => await validateAlterBio(bio),
    onSuccess: (result) => {
      if (result?.success) { showFlash(t("userAlterBioSuccess")); }
    },
    
  })

  const handleAlterBio = async (e) => {
    await submit(e);
  }

  return(
    <FormCard
      onSubmit={handleAlterBio}
      errorMessage={error}
      autoComplete={false}
    >
      
      <InputField
        icon="BookContent"
        id="bioField"
        type="textarea"
        rows="5"
        placeholder={t("userBioPlaceholder")}
        onChange={(e) => setBio(e.target.value)}
        onClick={() => setError("")}
        value={bio}
      />

      <InputField
        id="bioSubmit"
        type="submit"
        value={loading ? t("pleaseWait") : t("saveChanges")}
      />

    </FormCard>
  )
}

const MoreActions = ({ navigate, showFlash }) => {

  

  const { submit: handleLogout } = useSubmit({
    action: async () => await logout(),  
    
    onSuccess: (result) => {
      if (result?.success) {
        window.location.href = `${window.location.origin}/login`;
      }
    },

    onError: (err) => {
      showFlash(err?.message);
    },
  });

  return(
    <>
      <Button
      onClick={async () => await handleLogout()}
        fullWidth={true}
        icon="ArrowOutRightSquareHalf"
        bgColour="hsla(0,100%,60%,1)"
        borderColour="hsla(0,100%,70%,1)"
        text="Log out"
      />
    </>
  )
}

export default function UserArea() {

  const { user } = useAuth();
  const { t } = useTranslation();
  const { showFlash } = useFlash();
  const navigate = useNavigate();

  const [avatarKey, setAvatarKey] = useState(Date.now());
  const currAvatar = user?.avatar ? `${user.avatar.split("?")[0]}?t=${avatarKey}` : null;

  const cards = [
    {
      title: t("userAvatarTitle"),
      element: <AlterAvatar t={t} showFlash={showFlash} onAvatarSuccess={() => setAvatarKey(Date.now())} />,
    },
    { title: t("userBioTitle"), element: <AlterBio t={t} showFlash={showFlash} currentBio={user?.bio} /> },
    { title: t("userPwdTitle"), element: <AlterPassword t={t} showFlash={showFlash} /> },
    { title: t("userMoreActions"), element: <MoreActions navigate={navigate} showFlash={showFlash} /> }
  ];

  return(
    <section className="flex flex-col gap-4 mx-auto w-full max-w-[48rem]">
      <UserTemplate
           className
            user={{...user, avatar: currAvatar, bio: null, }}
            avatarAltText={t("userUserAvatar", { username: user?.username })}
        />

        {cards.map(({ title, element }) => ( 
          <FluentCard headerTitle={title} key={title}>
            {element}
          </FluentCard>
        ))}
    </section>
  );
}
