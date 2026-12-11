import { getAllPosts } from "@api/Post";
import PostTemplate from "@features/post/PostTemplate";
import { InfiniteScroll } from "@features/shared/InfiniteScroll";
import { useInfiniteList } from "@hooks/useInfiniteList";

export default function Home() {

  const { items: posts, hasMore, loading, error,loadMore } = useInfiniteList({
    fetchPage: ({ offset, limit }) => getAllPosts(offset, limit),
  });
  
  return (
    <section className="flex flex-col gap-6 mx-auto w-full max-w-[32rem]">
      <InfiniteScroll
        onLoadMore={loadMore}
        hasMore={hasMore}
        isLoading={loading}
        error={!!error}
      >
        <PostTemplate entries={posts} />
      </InfiniteScroll>

    </section>
  );
}
