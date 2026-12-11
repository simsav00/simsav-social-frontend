import FluentCard from "@features/shared/FluentCard"
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { getPost } from "@api/Post";
import { getComments } from "@api/Comment";
import { validateComment }  from "@services/Comment";
import { useFlash} from "@context/FlashContext";
import { useParams } from "react-router-dom";
import PostTemplate from "@features/post/PostTemplate";
import CommentTemplate from "@features/comment/CommentTemplate";
import FormCard from "@features/shared/FormCard";
import InputField from "@features/shared/InputField";
import { useNavigate } from "react-router-dom";
import { useSubmit } from "@hooks/useSubmit";
import { useInfiniteList } from "@hooks/useInfiniteList";
import { InfiniteScroll } from "@features/shared/InfiniteScroll";

export default function ViewPost() {

  const {showFlash } = useFlash();
  const { id  } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [comment, setComment] = useState("");
  
  const [post, setPost] = useState(null);

  const { submit: fetchPost } = useSubmit({
    action: async () => await getPost(id),
    onSuccess: (result) => {
      if (result?.success) {
        setPost(result.data);
      }
    },
    onError: (err) => showFlash(err?.message),
  });

  const {
    loadMore: fetchComments,
    reset: resetComments,
    items: comments,
    hasMore: commentsHasMore,
    loading: commentsLoading,
    error: commentsError,
  } = useInfiniteList({
    fetchPage: async ({ offset, limit }) => {
      const result = await getComments(id, offset, limit);
      return result;
    },
  });

  useEffect(() => {
    if(id == null) {
      showFlash(t("postMissingIdentificationId"));
      navigate("/", { replace: true });
      return;
    }

    fetchPost();
  }, []);

  const { submit: postComment, error, setError, loading } = useSubmit({
    action: async () => await validateComment(id, comment),
    onSuccess: (result) => {
      if (result?.success) {
        setComment("");
        resetComments();
      }
    }, 
    
  });

  const handlePostComment = async (e) => {
    await postComment(e);
  }

  return ( 

    post && (
      <FluentCard headerTitle={t("viewPostTitle", { id })} 
                  className="mx-auto w-full max-w-[100rem]"
                  containerProps={{ className: "flex flex-col gap-8 sm:p-1 pt-4" }}>
        <PostTemplate entries={post} 
                      post={{ attachmentSize: 42, }} 
                      options={{ 
                        border: false, 
                        addPadding: false, 
                        clickToViewPost: false,
                      }}
                      
        />
        
        <FormCard
          onSubmit={handlePostComment}  
          errorMessage={error}
        >
          <InputField
            type="textarea"
            id="commentArea"
            icon="Message"
            placeholder={t("commentPlaceholder")}
            rows="4"
            onChange={(e) => setComment(e.target.value)}
            onClick={() => setError("")}
            value={comment}
          />

          <InputField
            type="submit"
            id="submitComment"
            value={loading ? t("pleaseWait") : t("commentSubmitValue")}
          />
        </FormCard>

        <FluentCard headerTitle={t("viewPostCommentsTitle", { length: comments?.length || 0 })} addPadding={false} transparent={true}>
          <InfiniteScroll
            onLoadMore={fetchComments}
            hasMore={commentsHasMore}
            isLoading={commentsLoading}
            error={commentsError}
          >
            <CommentTemplate entries={comments} />
          </InfiniteScroll>
        </FluentCard>
      </FluentCard> 
    )

  );
}
