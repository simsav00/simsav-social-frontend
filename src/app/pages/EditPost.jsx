import FormCard from "@features/shared/FormCard";
import InputField from "@features/shared/InputField";
import { validateEditPost } from "@services/Post";
import { getPost } from "@api/Post";
import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import FluentCard from "@features/shared/FluentCard";
import { useNavigate,useParams } from "react-router-dom";
import { useFlash } from "@context/FlashContext";
import { useSubmit } from "@hooks/useSubmit";

export default function EditPost() {

  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { showFlash } = useFlash();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const { submit: fetchPost } = useSubmit({
    action: async () => await getPost(id),

    onSuccess: (result) => {
      if (result?.success) {
        setTitle(result.data.title);
        setDesc(result.data.description);
      }
    },
  });

  useEffect(() => {
    if (id == null) {
      showFlash(t("postMissingIdentificationId"));
      navigate("/", { replace: true });
      return;
    }

    fetchPost();
  }, []);

  const { submit, error, setError, loading } = useSubmit({
    action: async () => await validateEditPost(id, title, desc),

    onSuccess: (result) => {
      if(result?.status === 200) {
        navigate("/", { replace: true });
      }
    },
  })

  const handleEditPost = async (e) => {
    await submit(e);
  }

  return (
    <FluentCard elementType="section" 
                className="w-full max-w-[48rem] mx-auto"
                headerTitle={t("postEditCardTitle", { id })}
    >
      <FormCard onSubmit={handleEditPost} errorMessage={error} autoComplete={false}>
          <InputField
            id="title"
            type="textarea" 
            placeholder={t("postTitlePlaceholder")}
            icon="Heading1" 
            rows="1"
            onChange={(e) => setTitle(e.target.value)}
            onClick={() => setError("")}
            value={title}
          />

          <InputField
            id="desc"
            type="textarea"
            placeholder={t("postDescriptionPlaceholder")}
            icon="ListSquare"
            rows="5"
            onChange={(e) => setDesc(e.target.value)}
            onClick={() => setError("")}
            value={desc}
          />

          <InputField
            id="submitPost"
            type="submit"
            onClick={() => setError("")}
            value={loading ? t("pleaseWait") : t("postEditSubmitValue")}
          />
      </FormCard>
    </FluentCard>
  )
}
