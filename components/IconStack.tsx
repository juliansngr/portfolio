import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type IconStackContextValue = {
  activeHref: string | null;
  setActiveHref: (href: string | null) => void;
};

const IconStackContext = createContext<IconStackContextValue | null>(null);

export function useIconStack() {
  return useContext(IconStackContext);
}

export default function IconStack({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeHref) return;

    function closeOnOutsidePress(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !stackRef.current?.contains(event.target)
      ) {
        setActiveHref(null);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveHref(null);
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeHref]);

  return (
    <IconStackContext.Provider value={{ activeHref, setActiveHref }}>
      <div
        ref={stackRef}
        className={`icon-stack ${className ?? ""}`}
        data-expanded={activeHref ? true : undefined}
      >
        {children}
      </div>
    </IconStackContext.Provider>
  );
}
