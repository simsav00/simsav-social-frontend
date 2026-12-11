import FormCard from "@features/shared/FormCard";
import InputField from "@features/shared/InputField";
import { validateNewPost } from "@services/Post";
import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import FluentCard from "@features/shared/FluentCard";
import { useNavigate } from "react-router-dom";
import { useSubmit } from "@hooks/useSubmit";

export default function NewPost() {

  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);

  const { submit: handleNewPost, error, setError, loading } = useSubmit({
    action: async () => await validateNewPost(title, desc, file),
   
    onSuccess: (result) => {
      if (result?.success) {
        navigate("/", { replace: true });
      }
    }
  });

  return (
    <FluentCard elementType="section" 
                className="w-full max-w-[48rem] mx-auto"
                headerTitle={t("postCardTitle")}
    >
      <FormCard onSubmit={handleNewPost} errorMessage={error} autoComplete={false}>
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
            id="fileupload"
            type="file"
            icon="File"
            onClick={() => setError("")}
            accept="image/*,video/*"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <InputField
            id="submitPost"
            type="submit"
            onClick={() => setError("")}
            value={loading ? t("pleaseWait") : t("postSubmitValue")}
          />
      </FormCard>
    </FluentCard>
  )
}
