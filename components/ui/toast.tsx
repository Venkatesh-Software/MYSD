"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";

const EVENT = "mysd:toast";

export const toast = (text: string) => window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: text }));

export function ToastHost() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (e: Event) => {
      setText((e as CustomEvent<string>).detail);
      setOpen(true);
      // As a popover the message also appears above an open menu or photo. Reopening puts it on top.
      box.current?.hidePopover?.();
      box.current?.showPopover?.();
      clearTimeout(timer);
      timer = setTimeout(() => {
        setOpen(false);
        box.current?.hidePopover?.();
      }, 3200);
    };
    window.addEventListener(EVENT, show);
    return () => {
      window.removeEventListener(EVENT, show);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div
      ref={box}
      popover="manual"
      role="status"
      className={`pointer-events-none fixed inset-auto bottom-24 left-1/2 m-0 border-0 z-50 w-max max-w-[92vw] -translate-x-1/2 rounded-xl bg-footer px-5 py-3 text-center text-white transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
    >
      {text}
    </div>
  );
}

export function ToastButton({ text, className, label, children }: { text: string; className?: string; label?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} aria-label={label} onClick={() => toast(text)}>
      {children}
    </button>
  );
}

export function CopyLinkButton({ url }: { url: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast("लिंक कॉपी हो गया");
    } catch {
      toast("लिंक कॉपी नहीं हुआ, कृपया दोबारा कोशिश करें");
    }
  };
  return (
    <button type="button" className="btn btn-white" onClick={copy}>
      <Icon name="copy" />
      लिंक कॉपी करें
    </button>
  );
}
