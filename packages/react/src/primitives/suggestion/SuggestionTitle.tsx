"use client";

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { useAuiState } from "@assistant-ui/store";

export namespace SuggestionPrimitiveTitle {
  export type Element = HTMLSpanElement;
  export type Props = ComponentPropsWithoutRef<"span">;
}

/**
 * Renders the title of the suggestion.
 *
 * @example
 * ```tsx
 * <SuggestionPrimitive.Title />
 * ```
 */
export const SuggestionPrimitiveTitle = forwardRef<
  SuggestionPrimitiveTitle.Element,
  SuggestionPrimitiveTitle.Props
>((props, ref) => {
  const title = useAuiState((s) => s.suggestion.title);

  return (
    <span {...props} ref={ref}>
      {props.children ?? title}
    </span>
  );
});

SuggestionPrimitiveTitle.displayName = "SuggestionPrimitive.Title";
