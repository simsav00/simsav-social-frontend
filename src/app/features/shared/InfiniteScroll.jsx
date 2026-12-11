import { useEffect, useRef } from 'react';

const DEFAULT_LOADER = (
  <p role="status" style={{ textAlign: 'center', padding: '1rem' }}>
    Loading...
  </p>
);

export const InfiniteScroll = ({
  children,
  onLoadMore,
  hasMore,
  isLoading = false,
  error = false,
  loader = DEFAULT_LOADER,
  rootMargin = '200px',
  root = null,
}) => {
  const sentinelRef = useRef(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  });

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (
      !sentinel ||
      !hasMore ||
      isLoading ||
      error ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          onLoadMoreRef.current();
        }
      },
      { root, rootMargin }
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, isLoading, error, root, rootMargin]);

  return (
    <>
      {children}
      {isLoading && loader}
      {hasMore && (
        <div
          ref={sentinelRef}
          aria-hidden="true"
          style={{ height: 1, width: '100%', pointerEvents: 'none' }}
        />
      )}
    </>
  );
}