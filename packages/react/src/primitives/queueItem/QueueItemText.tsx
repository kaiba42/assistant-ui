"use client";

import {
  type ComponentPropsWithoutRef,
  forwardRef,
} from "react";
import { useAuiState } from "@assistant-ui/store";

export namespace QueueItemPrimitiveText {
  export type Element = HTMLSpanElement;
  export type Props = ComponentPropsWithoutRef<"span">;
}

/**
 * Renders the prompt text of a queue item.
 *
 * @example
 * ```tsx
 * <QueueItemPrimitive.Text />
 * ```
 */
export const QueueItemPrimitiveText = forwardRef<
  QueueItemPrimitiveText.Element,
  QueueItemPrimitiveText.Props
>((props, ref) => {
  const prompt = useAuiState((s) => s.queueItem.prompt);

  return (
    <span {...props} ref={ref}>
      {props.children ?? prompt}
    </span>
  );
});

QueueItemPrimitiveText.displayName = "QueueItemPrimitive.Text";
