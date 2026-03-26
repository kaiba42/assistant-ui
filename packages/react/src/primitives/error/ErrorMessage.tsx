"use client";

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { useMessageError } from "@assistant-ui/core/react";

export namespace ErrorPrimitiveMessage {
  export type Element = HTMLSpanElement;
  export type Props = ComponentPropsWithoutRef<"span">;
}

export const ErrorPrimitiveMessage = forwardRef<
  ErrorPrimitiveMessage.Element,
  ErrorPrimitiveMessage.Props
>(({ children, ...props }, forwardRef) => {
  const error = useMessageError();

  if (error === undefined) return null;

  return (
    <span {...props} ref={forwardRef}>
      {children ?? String(error)}
    </span>
  );
});

ErrorPrimitiveMessage.displayName = "ErrorPrimitive.Message";
