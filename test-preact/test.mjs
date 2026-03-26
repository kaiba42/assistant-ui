/**
 * Test assistant-ui packages with preact/compat aliased as react.
 * We use Node.js module hooks to intercept "react" imports.
 */
import { register } from "node:module";

// Register a loader that redirects react → preact/compat
register(
  "data:text/javascript," +
    encodeURIComponent(`
export async function resolve(specifier, context, nextResolve) {
  if (specifier === "react" || specifier === "react-dom") {
    return nextResolve("preact/compat", context);
  }
  if (specifier === "react/jsx-runtime" || specifier === "react/jsx-dev-runtime") {
    return nextResolve("preact/jsx-runtime", context);
  }
  return nextResolve(specifier, context);
}
`),
);

// Now test imports
try {
  const assistantStream = await import("assistant-stream");
  console.log("✓ assistant-stream");

  const tap = await import("@assistant-ui/tap");
  console.log("✓ @assistant-ui/tap");

  const store = await import("@assistant-ui/store");
  console.log("✓ @assistant-ui/store");

  const core = await import("@assistant-ui/core");
  console.log("✓ @assistant-ui/core");

  const react = await import("@assistant-ui/react");
  console.log("✓ @assistant-ui/react");

  // Check key exports exist
  const exports = Object.keys(react).sort();
  console.log(`\n  Exports: ${exports.length} total`);

  const key = [
    "ThreadPrimitive",
    "ComposerPrimitive",
    "MessagePrimitive",
    "ActionBarPrimitive",
  ];
  for (const k of key) {
    console.log(`  ${exports.includes(k) ? "✓" : "✗"} ${k}`);
  }

  console.log("\n✅ All packages import successfully with preact/compat");
} catch (e) {
  console.error("\n❌ Import failed:", e.message);
  console.error(e.stack);
  process.exit(1);
}
