"use client";

import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useCallback,
} from "react";
import { useAui, useAuiState } from "@assistant-ui/store";
import { composeEventHandlers } from "../../utils/radix-compat";

// ---- Root ----

export namespace ComposerPrimitiveQuote {
  export type Element = HTMLDivElement;
  export type Props = ComponentPropsWithoutRef<"div">;
}

/**
 * Renders a container for the quoted text preview in the composer.
 * Only renders when a quote is set.
 *
 * @example
 * ```tsx
 * <ComposerPrimitive.Quote>
 *   <ComposerPrimitive.QuoteText />
 *   <ComposerPrimitive.QuoteDismiss>×</ComposerPrimitive.QuoteDismiss>
 * </ComposerPrimitive.Quote>
 * ```
 */
export const ComposerPrimitiveQuote = forwardRef<
  ComposerPrimitiveQuote.Element,
  ComposerPrimitiveQuote.Props
>((props, forwardedRef) => {
  const quote = useAuiState((s) => s.composer.quote);
  if (!quote) return null;

  return <div {...props} ref={forwardedRef} />;
});

ComposerPrimitiveQuote.displayName = "ComposerPrimitive.Quote";

// ---- QuoteText ----

export namespace ComposerPrimitiveQuoteText {
  export type Element = HTMLSpanElement;
  export type Props = ComponentPropsWithoutRef<"span">;
}

/**
 * Renders the quoted text content.
 *
 * @example
 * ```tsx
 * <ComposerPrimitive.QuoteText />
 * ```
 */
export const ComposerPrimitiveQuoteText = forwardRef<
  ComposerPrimitiveQuoteText.Element,
  ComposerPrimitiveQuoteText.Props
>(({ children, ...props }, forwardedRef) => {
  const text = useAuiState((s) => s.composer.quote?.text);
  if (!text) return null;

  return (
    <span {...props} ref={forwardedRef}>
      {children ?? text}
    </span>
  );
});

ComposerPrimitiveQuoteText.displayName = "ComposerPrimitive.QuoteText";

// ---- QuoteDismiss ----

export namespace ComposerPrimitiveQuoteDismiss {
  export type Element = HTMLButtonElement;
  export type Props = ComponentPropsWithoutRef<"button">;
}

/**
 * A button that clears the current quote from the composer.
 *
 * @example
 * ```tsx
 * <ComposerPrimitive.QuoteDismiss>×</ComposerPrimitive.QuoteDismiss>
 * ```
 */
export const ComposerPrimitiveQuoteDismiss = forwardRef<
  ComposerPrimitiveQuoteDismiss.Element,
  ComposerPrimitiveQuoteDismiss.Props
>(({ onClick, ...props }, forwardedRef) => {
  const aui = useAui();
  const handleDismiss = useCallback(() => {
    aui.composer().setQuote(undefined);
  }, [aui]);

  return (
    <button
      type="button"
      {...props}
      ref={forwardedRef}
      onClick={composeEventHandlers(onClick, handleDismiss)}
    />
  );
});

ComposerPrimitiveQuoteDismiss.displayName = "ComposerPrimitive.QuoteDismiss";
