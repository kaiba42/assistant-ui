"use client";

import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useCallback,
} from "react";
import { composeEventHandlers } from "../../../utils/radix-compat";
import { useMentionContext } from "./ComposerMentionContext";

// =============================================================================
// MentionBack — Button to navigate back from items to categories
// =============================================================================

export namespace ComposerPrimitiveMentionBack {
  export type Element = HTMLButtonElement;
  export type Props = ComponentPropsWithoutRef<"button">;
}

/**
 * A button that navigates back from category items to the category list.
 * Only renders when a category is active (drill-down view).
 *
 * @example
 * ```tsx
 * <ComposerPrimitive.MentionBack>
 *   &larr; Back
 * </ComposerPrimitive.MentionBack>
 * ```
 */
export const ComposerPrimitiveMentionBack = forwardRef<
  ComposerPrimitiveMentionBack.Element,
  ComposerPrimitiveMentionBack.Props
>(({ onClick, ...props }, forwardedRef) => {
  const { activeCategoryId, isSearchMode, goBack } = useMentionContext();

  const handleClick = useCallback(() => {
    goBack();
  }, [goBack]);

  if (!activeCategoryId || isSearchMode) return null;

  return (
    <button
      type="button"
      {...props}
      ref={forwardedRef}
      onClick={composeEventHandlers(onClick, handleClick)}
    />
  );
});

ComposerPrimitiveMentionBack.displayName = "ComposerPrimitive.MentionBack";
