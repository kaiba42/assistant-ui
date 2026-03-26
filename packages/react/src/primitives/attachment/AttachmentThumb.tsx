"use client";

import { ComponentPropsWithoutRef, forwardRef } from "react";
import { useAuiState } from "@assistant-ui/store";

type PrimitiveDivProps = ComponentPropsWithoutRef<"div">;

export namespace AttachmentPrimitiveThumb {
  export type Element = HTMLDivElement;
  export type Props = PrimitiveDivProps;
}

export const AttachmentPrimitiveThumb = forwardRef<
  AttachmentPrimitiveThumb.Element,
  AttachmentPrimitiveThumb.Props
>((props, ref) => {
  const ext = useAuiState((s) => {
    const parts = s.attachment.name.split(".");
    return parts.length > 1 ? parts.pop()! : "";
  });
  return (
    <div {...props} ref={ref}>
      .{ext}
    </div>
  );
});

AttachmentPrimitiveThumb.displayName = "AttachmentPrimitive.unstable_Thumb";
