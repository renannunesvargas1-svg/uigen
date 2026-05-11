import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

afterEach(() => {
  cleanup();
});

// str_replace_editor
test("shows 'Creating' for str_replace_editor create command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="call"
      args={{ command: "create", path: "/src/components/Button.jsx" }}
    />
  );
  expect(screen.getByText("Creating Button.jsx")).toBeDefined();
});

test("shows 'Editing' for str_replace_editor str_replace command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="call"
      args={{ command: "str_replace", path: "/App.jsx" }}
    />
  );
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows 'Editing' for str_replace_editor insert command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="result"
      args={{ command: "insert", path: "/src/Card.jsx" }}
    />
  );
  expect(screen.getByText("Editing Card.jsx")).toBeDefined();
});

test("shows 'Reading' for str_replace_editor view command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="call"
      args={{ command: "view", path: "/src/utils.ts" }}
    />
  );
  expect(screen.getByText("Reading utils.ts")).toBeDefined();
});

// file_manager
test("shows 'Renaming' for file_manager rename command", () => {
  render(
    <ToolInvocationBadge
      toolName="file_manager"
      state="call"
      args={{ command: "rename", path: "/OldName.jsx", new_path: "/NewName.jsx" }}
    />
  );
  expect(screen.getByText("Renaming OldName.jsx → NewName.jsx")).toBeDefined();
});

test("shows 'Deleting' for file_manager delete command", () => {
  render(
    <ToolInvocationBadge
      toolName="file_manager"
      state="result"
      args={{ command: "delete", path: "/src/Unused.jsx" }}
    />
  );
  expect(screen.getByText("Deleting Unused.jsx")).toBeDefined();
});

// State indicator
test("shows spinner when state is not result", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="call"
      args={{ command: "create", path: "/App.jsx" }}
    />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows green dot when state is result", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="result"
      args={{ command: "create", path: "/App.jsx" }}
    />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

// Fallbacks
test("falls back gracefully when args are empty", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      state="call"
      args={{}}
    />
  );
  expect(screen.getByText("Processing file")).toBeDefined();
});

test("falls back to toolName for unknown tools", () => {
  render(
    <ToolInvocationBadge
      toolName="unknown_tool"
      state="call"
      args={{}}
    />
  );
  expect(screen.getByText("unknown_tool")).toBeDefined();
});
