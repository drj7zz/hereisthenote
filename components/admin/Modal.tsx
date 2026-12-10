"use client";

import { useEffect } from "react";
import { Icon } from "@/components/Icon";

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>{title}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <Icon name="trash" style={{ width: 16, height: 16, display: "none" }} />
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Toast({ message, isError }: { message: string; isError?: boolean }) {
  return <div className={`toast ${isError ? "err" : ""}`}>{message}</div>;
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="glass empty">
      <Icon name="file" />
      <p>{text}</p>
    </div>
  );
}
