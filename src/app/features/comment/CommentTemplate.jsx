import PostCard from "@features/post/PostCard/PostCard";
import SmallText from "@features/shared/SmallText";
import { useEffect, useRef, useState } from "react";
import { deleteComment } from "@api/Comment";
import { useFlash } from "@context/FlashContext";
import { useTranslation } from "react-i18next";
import AnimatedList from "@/app/features/shared/AnimatedList";
import { useAuth } from "@context/AuthContext";
import { useSubmit } from "@/app/hooks/useSubmit";

export default function CommentTemplate({ entries, options, comment, ...props }) {

      const { user } = useAuth();
      const { showFlash } = useFlash();
      const { t } = useTranslation();

      const [comments, setComments] = useState();

      const { submit: handleDeleteComment } = useSubmit({
        action: async (commentId) => await deleteComment(commentId),

        onSuccess: (result, commentId) => {
          if(result?.success) {
            setComments((comments) => comments.filter((comment) => comment.id !== commentId));
          }
        },

        onError: (err) => showFlash(t(err?.message)),
      })

      const renderComment = (
      {
        id,
        author_id,
        username,
        comment,
        avatar,
        post_date
      },
      idx
      ) => (
      <PostCard
        key={id || idx}
        post={{
          contentType: "comment",
          description: comment,
          username,
          profile: {
            avatar,
            link: `/user/${author_id}`,
          },
          datetime: post_date,
          ...comment,
        }}
        options={{
          brighter: options?.brighter || true,
          ...options,
        }}
        footer={{
          enabled: true,
          sectionLeft: [
            {
              icon: "Trash",
              title: t("commentCardDelete", { id }),
              onClick: async () => handleDeleteComment(null, id),
              showOnCondition: user.id === author_id || user.role === "admin",
            },
          ]
        }}
      />
    );

    useEffect(() => {
      if(entries) {
        setComments(Array.isArray(entries) ? entries : [entries]);
      }
    }, [entries]);

    return(
      <div {...props} role="presentation">
      {  comments ? (
          <AnimatedList className="flex flex-col gap-4">
              {comments?.map(renderComment)}
          </AnimatedList>
        ) : <SmallText>{ t("noContentFound") }</SmallText>}
      </div>

    )


}
