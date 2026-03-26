"use client";

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { useAuiState } from "@assistant-ui/store";

export namespace SuggestionPrimitiveDescription {
  export type Element = HTMLSpanElement;
  export type Props = ComponentPropsWithoutRef<"span">;
}

/**
 * Renders the description/label of the suggestion.
 *
 * @example
 * ```tsx
 * <SuggestionPrimitive.Description />
 * ```
 */
export const SuggestionPrimitiveDescription = forwardRef<
  SuggestionPrimitiveDescription.Element,
  SuggestionPrimitiveDescription.Props
>((props, ref) => {
  const label = useAuiState((s) => s.suggestion.label);

  return (
    <span {...props} ref={ref}>
      {props.children ?? label}
    </span>
  );
});

SuggestionPrimitiveDescription.displayName = "SuggestionPrimitive.Description";
