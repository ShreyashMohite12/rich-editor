import React from "react";
import { exec } from "../utils/commands";
import type { Command } from "../core/types";
import { getPluginButtons } from "../core/plugins";

interface ToolbarProps {
  onCommand?: (cmd: Command) => void;
}

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  children,
  ...props
}) => (
  <button
    {...props}
    className="btn btn-success me-2 shadow-sm hover:scale-105 transition-transform rounded px-3 py-1.5 font-medium"
  >
    {children}
  </button>
);

export const Toolbar: React.FC<ToolbarProps> = ({ onCommand }) => {
  const run = (cmd: Command) => {
    exec(cmd);
    onCommand?.(cmd);
  };

  const pluginButtons = getPluginButtons();

  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {/* Core formatting buttons */}
      <Button onClick={() => run("bold")}>Bold</Button>
      <Button onClick={() => run("italic")}>Italic</Button>
      <Button onClick={() => run("underline")}>Underline</Button>
      <Button onClick={() => run("h1")}>H1</Button>
      <Button onClick={() => run("h2")}>H2</Button>
      <Button onClick={() => run("paragraph")}>P</Button>
      <Button onClick={() => run("ul")}>• List</Button>
      <Button onClick={() => run("ol")}>1. List</Button>
      <Button onClick={() => run("code")}>{"<>"} Code</Button>
      <Button onClick={() => run("link")}>Link</Button>
      <Button onClick={() => run("undo")}>Undo</Button>
      <Button onClick={() => run("redo")}>Redo</Button>

      {/* Plugin buttons */}
      {pluginButtons.length > 0 && <span className="mx-2 border-start" />}
      {pluginButtons.map((btn) => (
        <Button key={btn.id} onClick={btn.run}>
          {btn.label}
        </Button>
      ))}

      {/* Utility buttons */}
      <Button onClick={() => document.execCommand("removeFormat")}>Clear</Button>
      <Button
        onClick={() => {
          const html = document.querySelector("pre")?.textContent || "";
          if (html) navigator.clipboard.writeText(html);
        }}
      >
        Copy HTML
      </Button>
    </div>
  );
};