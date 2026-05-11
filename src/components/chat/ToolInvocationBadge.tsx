import { Loader2 } from "lucide-react";

interface ToolInvocationBadgeProps {
  toolName: string;
  state: "partial-call" | "call" | "result";
  args: Record<string, unknown>;
}

function getLabel(toolName: string, args: Record<string, unknown>): string {
  const path = typeof args.path === "string" ? args.path : "";
  const filename = path.split("/").filter(Boolean).pop() || path;

  if (toolName === "str_replace_editor") {
    switch (args.command) {
      case "create":
        return `Creating ${filename}`;
      case "str_replace":
      case "insert":
        return `Editing ${filename}`;
      case "view":
        return `Reading ${filename}`;
      default:
        return filename ? `Processing ${filename}` : "Processing file";
    }
  }

  if (toolName === "file_manager") {
    const newPath = typeof args.new_path === "string" ? args.new_path : "";
    const newFilename = newPath.split("/").filter(Boolean).pop() || newPath;
    switch (args.command) {
      case "rename":
        return `Renaming ${filename} → ${newFilename}`;
      case "delete":
        return `Deleting ${filename}`;
      default:
        return filename ? `Processing ${filename}` : "Processing file";
    }
  }

  return toolName;
}

export function ToolInvocationBadge({ toolName, state, args }: ToolInvocationBadgeProps) {
  const done = state === "result";
  const label = getLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {done ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
