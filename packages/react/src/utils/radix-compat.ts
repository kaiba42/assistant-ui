import { useCallback, useEffect, useRef } from "react";

/**
 * Replacement for @radix-ui/primitive composeEventHandlers
 */
export const composeEventHandlers = <E>(
  outerHandler?: (event: E) => void,
  innerHandler?: (event: E) => void,
  { checkForDefaultPrevented = true } = {},
) => {
  return (event: E) => {
    outerHandler?.(event);
    if (
      !checkForDefaultPrevented ||
      !(event as unknown as Event).defaultPrevented
    ) {
      innerHandler?.(event);
    }
  };
};

/**
 * Replacement for @radix-ui/react-compose-refs useComposedRefs
 */
type PossibleRef<T> = React.Ref<T> | undefined;

function setRef<T>(ref: PossibleRef<T>, value: T) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref !== null && ref !== undefined) {
    (ref as React.MutableRefObject<T>).current = value;
  }
}

export function useComposedRefs<T>(
  ...refs: PossibleRef<T>[]
): React.RefCallback<T> {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback((node: T) => {
    refs.forEach((ref) => setRef(ref, node));
  }, refs);
}

/**
 * Replacement for @radix-ui/react-use-callback-ref useCallbackRef
 */
export function useCallbackRef<T extends (...args: any[]) => any>(
  callback: T | undefined,
): T {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  return useCallback(
    ((...args: any[]) => callbackRef.current?.(...args)) as T,
    [],
  );
}

/**
 * Replacement for @radix-ui/react-use-escape-keydown useEscapeKeydown
 */
export function useEscapeKeydown(
  onEscapeKeyDown?: (event: KeyboardEvent) => void,
  ownerDocument: Document = globalThis.document,
) {
  const onEscapeKeyDownRef = useCallbackRef(onEscapeKeyDown);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onEscapeKeyDownRef(event);
      }
    };
    ownerDocument.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      ownerDocument.removeEventListener("keydown", handleKeyDown, {
        capture: true,
      });
  }, [onEscapeKeyDownRef, ownerDocument]);
}
