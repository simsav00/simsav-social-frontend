import PostCard from "@features/post/PostCard/PostCard";
import SmallText from "@features/shared/SmallText";
import * as PostAPI from "@api/Post";
import { useEffect, useRef, useState } from "react";
import { useFlash } from "@context/FlashContext";
import { useTranslation } from "react-i18next";
import AnimatedList from "@/app/features/shared/AnimatedList";
import {useAuth} from "@context/AuthContext";
import { useSubmit } from "@/app/hooks/useSubmit";

export default function PostTemplate({ entries, options, post, ...props }) {

      const { user } = useAuth();
      const { showFlash } = useFlash();
      const { t } = useTranslation();

      const [posts, setPosts] = useState();

      const { submit: handleLikePost } = useSubmit({
        action: (postId) => PostAPI.likePost(postId),

        onSuccess: (result, postId) => {
          if (result.success) {
            setPosts((posts) => posts.map((post) => {
              if (post.id !== postId) return post;

              return {
                ...post,
                liked: result?.status === 201,
                total_likes: result?.status === 201 ? post.total_likes + 1 : post.total_likes - 1,
              }
            }));
          }
        },
        onError: (err) => showFlash(t(err?.message)),
      });

      const { submit: handleSharePost } = useSubmit({
        action: async (postId) => {
          navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
          return true;
        },

        onSuccess: () => showFlash(t("copiedToClipboard")),

        onError: (err) => showFlash(t(err?.message)),
      });

      const { submit: handleDeletePost } = useSubmit({
        action: async (postId) => await PostAPI.deletePost(postId),

        onSuccess: (result, postId) => {
          if (result?.status === 200) {
            setPosts((posts) => posts.filter((post) => post.id !== postId));
          }
        },

        onError: (err) => showFlash(t(err?.message)),
      });

      const renderPost = (
      {
        id,
        category,
        author_id,
        title,
        description,
        file_name,
        file_ext,
        file_url,
        post_date,
        total_comments,
        total_likes,
        username,
        avatar,
        liked,
      },
      idx
      ) => (
      <PostCard
        key={id || idx}
        post={{
          username,
          profile: {
            avatar,
            link: `/user/${author_id}`,
          },
          datetime: post_date,
          title,
          description,
          attachment: file_url,
          ext: file_ext,
          postLink: `/post/${id}`,
          ...post,
        }}
        options={{
          clickToViewPost: options?.clickToViewPost || true,
          ...options,
        }}
        footer={{
          enabled: true,
          sectionLeft: [
            {
              icon: "Like",
              text: total_likes,
              title: t("postCardLike", { id }),
              pack: liked ? "filled" : "solid",
              onClick: async () => await handleLikePost(null, id),
              showOnCondition: !!user,
            },
            {
              icon: "Message",
              text: total_comments,
              title: t("postCardView", { id }),
              link: `/post/${id}`,
              pack: "solid",
              showOnCondition: !!user,
            },
            {
              icon: "Share",
              title: t("postCardShare", { id }),
              onClick: async () => await handleSharePost(null, id),
              showOnCondition: !!user,
            },
          ],
          sectionRight: [
            {
              icon: "Edit",
              title: t("postCardEdit", { id }),
              link: `/edit/${id}`,
              showOnCondition: user.id === author_id,
            },
            {
              icon: "Trash",
              title: t("postCardDelete", { id }),
              onClick: async () =>await handleDeletePost(null, id),
              showOnCondition: user.id === author_id || user.role === "admin",
            },
          ],
        }}
      />
    );

    useEffect(() => {
      if(entries) {
        setPosts(Array.isArray(entries) ? entries : [entries]);
      }
    }, [entries]);

    return(

      <div {...props} role="presentation">
        {posts ? (
          <AnimatedList className="flex flex-col gap-4">
              {posts.map(renderPost)}
          </AnimatedList>
        ) : <SmallText>{ t("noContentFound") }</SmallText>}
      </div>

    )


}
