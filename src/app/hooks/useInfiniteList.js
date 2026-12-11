// @hooks/useInfiniteList.js
import { useRef, useState, useCallback } from "react";
import { useSubmit } from "@hooks/useSubmit";

export const useInfiniteList = ({ fetchPage, limit = 10, onError }) => {
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const offset = useRef(0);

  const { submit, loading, error } = useSubmit({
    action: async () => {
      const result = await fetchPage({ offset: offset.current, limit });
      if (!result?.success) throw new Error(result?.message || "errors.generic");
      return result;
    },
    onSuccess: ({ data }) => {
      offset.current += data.length;
      setItems((prev) => [...prev, ...data]);
      setHasMore(data.length === limit);
    },
    onError,
  });

  const loadMore = () => submit();

  const reset = useCallback(() => {
    offset.current = 0;
    setItems([]);
    setHasMore(true);
    submit();
  }, [submit]);

  return { items, hasMore, loading, error: !!error, loadMore, reset };
};
