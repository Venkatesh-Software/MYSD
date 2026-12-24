import { HELPLINE_SOON, HELP_MESSAGE, telLink, waLink } from "@/lib/links";
import type { Settings } from "@/lib/types";
import { Icon } from "./icons";
import { ToastButton } from "./toast";

type Props = { settings: Settings; className?: string; text?: string; tone?: string };

export function HelplineWhatsApp({ settings, className = "", text = "WhatsApp पर संपर्क करें", tone = "btn-whatsapp" }: Props) {
  const cls = `btn ${tone} ${className}`;
  const inner = <><Icon name="whatsapp" />{text}</>;
  return settings.helplineWhatsApp ? (
    <a className={cls} href={waLink(settings.helplineWhatsApp, HELP_MESSAGE)} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <ToastButton className={cls} text={HELPLINE_SOON}>{inner}</ToastButton>
  );
}

export function HelplineCall({ settings, className = "", text = "कॉल करें", tone = "btn-crimson" }: Props) {
  const cls = `btn ${tone} ${className}`;
  const inner = <><Icon name="call" />{text}</>;
  return settings.helplineCall ? (
    <a className={cls} href={telLink(settings.helplineCall)}>{inner}</a>
  ) : (
    <ToastButton className={cls} text={HELPLINE_SOON}>{inner}</ToastButton>
  );
}
