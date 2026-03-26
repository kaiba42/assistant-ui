"use client";

import { forwardRef, ComponentPropsWithoutRef } from "react";

export namespace ErrorPrimitiveRoot {
  export type Element = HTMLDivElement;
  export type Props = ComponentPropsWithoutRef<"div">;
}

export const ErrorPrimitiveRoot = forwardRef<
  ErrorPrimitiveRoot.Element,
  ErrorPrimitiveRoot.Props
>((props, forwardRef) => {
  return <div role="alert" {...props} ref={forwardRef} />;
});

ErrorPrimitiveRoot.displayName = "ErrorPrimitive.Root";
