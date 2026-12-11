import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BProgress } from '@bprogress/core';

export const useSubmit = ({ action, onSuccess, onError }) => {
    const { t } = useTranslation();
    const busy = useRef(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  
    const submit = async (e, ...args) => {
      e?.preventDefault();
      if (busy.current) return;
  
      try {
          busy.current = true;
          setLoading(true);
          setError("");
          BProgress.start();
        
          const result = args.length > 0 ? await action(...args) : await action();
          if (result) {
            if (args.length > 0) {
              await onSuccess?.(result, ...args);
            } else {
              await onSuccess?.(result);
            }
          } 
        
      } catch (err) {
          setError(t(err?.message, { ...err?.options?.i18n }));
          console.log(err?.options);
          onError?.(err);

      } finally {
          busy.current = false;
          BProgress.done();
          setLoading(false);
      }
    };
  
    return { submit, loading, error, setError };
}