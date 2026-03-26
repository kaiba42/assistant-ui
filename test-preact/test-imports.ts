/**
 * Test that core assistant-ui exports resolve with preact/compat.
 * We reference actual component/hook exports to prevent tree-shaking.
 */

// Framework-agnostic
import { AssistantStream } from "assistant-stream";
console.log("✓ assistant-stream:", typeof AssistantStream);

// Runtime
import { ModelContextRegistry } from "@assistant-ui/core";
console.log("✓ @assistant-ui/core:", typeof ModelContextRegistry);

// Store (uses useSyncExternalStore via preact/compat)
import { useAuiState, useAui } from "@assistant-ui/store";
console.log("✓ @assistant-ui/store:", typeof useAuiState, typeof useAui);

// React primitives (our Preact-compat fork)
import {
  ThreadPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  ActionBarPrimitive,
  BranchPickerPrimitive,
  AttachmentPrimitive,
} from "@assistant-ui/react";
console.log("✓ @assistant-ui/react primitives:");
console.log("  ThreadPrimitive:", Object.keys(ThreadPrimitive).join(", "));
console.log("  ComposerPrimitive:", Object.keys(ComposerPrimitive).join(", "));
console.log("  MessagePrimitive:", Object.keys(MessagePrimitive).join(", "));
console.log(
  "  ActionBarPrimitive:",
  Object.keys(ActionBarPrimitive).join(", "),
);
console.log(
  "  BranchPickerPrimitive:",
  Object.keys(BranchPickerPrimitive).join(", "),
);
console.log(
  "  AttachmentPrimitive:",
  Object.keys(AttachmentPrimitive).join(", "),
);

// Hooks
console.log("✓ hooks: (skipped legacy re-exports)");

console.log(
  "\n✅ All assistant-ui packages import and export correctly with Preact compat",
);

// Export everything to prevent tree-shaking
export {
  AssistantStream,
  ModelContextRegistry,
  useAuiState,
  useAui,
  ThreadPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  ActionBarPrimitive,
  BranchPickerPrimitive,
  AttachmentPrimitive,
};
