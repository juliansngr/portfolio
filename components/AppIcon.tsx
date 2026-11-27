import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { useIconStack } from "@/components/IconStack";

type AppIconProps = {
  href: string;
  src: string;
  label: string;
  description: string;
  featured?: boolean;
};

export default function AppIcon({
  href,
  src,
  label,
  description,
  featured = false,
}: AppIconProps) {
  const isEmail = href.startsWith("mailto:");
  const stack = useIconStack();
  const touchInput = useRef(false);
  const isActive = stack?.activeHref === href;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const isTouch =
      touchInput.current ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    if (
      !stack ||
      !isTouch ||
      event.detail === 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (!isActive) {
      event.preventDefault();
      stack.setActiveHref(href);
    } else {
      stack.setActiveHref(null);
    }
  }

  return (
    <Link
      href={href}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      className={`app-icon ${featured ? "app-icon-featured" : "app-icon-small"}`}
      aria-label={`${label} — ${description}`}
      data-active={isActive ? true : undefined}
      onPointerDown={(event) => {
        touchInput.current =
          event.pointerType === "touch" || event.pointerType === "pen";
      }}
      onKeyDown={() => {
        touchInput.current = false;
        stack?.setActiveHref(null);
      }}
      onClick={handleClick}
    >
      <Image
        src={src}
        alt=""
        width={featured ? 80 : 56}
        height={featured ? 80 : 56}
        sizes={featured ? "(min-width: 600px) 80px, 72px" : "56px"}
        className="app-icon-image"
      />
      <span className="app-icon-tooltip" aria-hidden="true">
        <span className="app-icon-label">{label}</span>
        <span className="app-icon-description">{description}</span>
        {isActive && (
          <span className="app-icon-action">Tap again to open ↗</span>
        )}
      </span>
    </Link>
  );
}
