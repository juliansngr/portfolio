import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function ProfilePortrait() {
  const [greetingVisible, setGreetingVisible] = useState(false);
  const greetingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (greetingTimer.current) clearTimeout(greetingTimer.current);
    };
  }, []);

  function hideGreeting() {
    if (greetingTimer.current) clearTimeout(greetingTimer.current);
    greetingTimer.current = null;
    setGreetingVisible(false);
  }

  function sayHi() {
    if (greetingTimer.current) clearTimeout(greetingTimer.current);
    setGreetingVisible(true);
    greetingTimer.current = setTimeout(hideGreeting, 2000);
  }

  return (
    <button
      type="button"
      className="profile-portrait"
      aria-label="Say hi to Julian"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") sayHi();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") hideGreeting();
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) sayHi();
      }}
      onBlur={hideGreeting}
      onKeyDown={(event) => {
        if (event.key === "Escape") hideGreeting();
      }}
      onClick={() => {
        if (greetingVisible) hideGreeting();
        else sayHi();
      }}
      data-greeting={greetingVisible ? true : undefined}
    >
      <Image
        src="/images/pb.webp"
        alt="Julian Dürr"
        width={64}
        height={64}
        className="portrait"
        priority
      />
      <span className="portrait-greeting" aria-hidden="true">
        Hi!
      </span>
    </button>
  );
}
