import FluentCard from "@features/shared/FluentCard"
import PostTemplate from "@features/post/PostTemplate"
import { getUser } from "@api/User"
import { getAllUserPosts } from "@api/Post"
import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react";
import {useFlash} from "@context/FlashContext";
import UserTemplate from "@features/user/UserTemplate";
import { useTranslation } from "react-i18next";
import { useSubmit } from "@hooks/useSubmit"
import { InfiniteScroll } from "@features/shared/InfiniteScroll";
import { useInfiniteList } from "@hooks/useInfiniteList";
export default function ViewUser() {

  const { t } = useTranslation();
  const navigate = useNavigate();
  const { showFlash } = useFlash();
  const { id } = useParams();
  const [user, setUser] = useState(null);

  const { submit: handleGetUser } = useSubmit({
    action: async () => await getUser(id),

    onSuccess: (result) => {
      if (result?.success) {
        setUser(result?.data);
      }
    },

    onError: (err) => showFlash(t(err?.message)),
  });

  const { items: posts,
    hasMore: postsHasMore,
    loading: postsLoading,
    error: postsError,
    loadMore:postsLoadMore
  } = useInfiniteList({
    fetchPage: ({ offset, limit }) => getAllUserPosts(user?.id, offset, limit),
    onError: (err) => showFlash(t(err?.message)),
  });
  
  useEffect(() => {
    if(id == null) {
      navigate("/", { replace:true });
    }
    const initialiseUser = async () => await handleGetUser();
    initialiseUser();
  }, []);

  return (
    <section className="w-full flex flex-col gap-4">
      {user && (
        <>
          <UserTemplate
            user={user}
            avatarAltText={t("userUserAvatar", { username: user?.username })}
            stats={[
              { name: t("userPostsText"), value: user?.total_posts  || 0},  
              { name: t("userLikesText"), value: user?.total_likes || 0},
              { name: t("userJoinedText"), value: new Intl.DateTimeFormat(t("locale"), { month: "short", year: "numeric" }).format(new Date(user?.reg_date))}
            ]}
          />

          <FluentCard headerTitle={t("userUserPosts", { username: user?.username })}
                      transparent={true}
                      className="w-full max-w-[48rem] mx-auto"
                      addPadding={false}
          >
            <InfiniteScroll
              onLoadMore={postsLoadMore}
              hasMore={postsHasMore}
              isLoading={postsLoading}
              error={!!postsError}
            >
              <PostTemplate entries={posts} />
            </InfiniteScroll>

          </FluentCard>

        </>
      )}
      
    </section>
  )
}
