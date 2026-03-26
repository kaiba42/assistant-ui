"use client";

import { ComponentPropsWithoutRef, forwardRef } from "react";

type PrimitiveDivProps = ComponentPropsWithoutRef<"div">;

export namespace ThreadListPrimitiveRoot {
  export type Element = HTMLDivElement;
  export type Props = PrimitiveDivProps;
}

export const ThreadListPrimitiveRoot = forwardRef<
  ThreadListPrimitiveRoot.Element,
  ThreadListPrimitiveRoot.Props
>((props, ref) => {
  return <div {...props} ref={ref} />;
});

ThreadListPrimitiveRoot.displayName = "ThreadListPrimitive.Root";
