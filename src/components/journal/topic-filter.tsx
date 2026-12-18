import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import "./topic-filter.css";

type Props = {
  topics: string[];
  value: string;
  onChange: (topic: string) => void;
};

export function TopicFilter({ topics, value, onChange }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const options = ["", ...topics];
  const selected = Math.max(0, options.indexOf(value));
  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function highlight(index: number) {
    setActive(index);
    requestAnimationFrame(() => {
      document.getElementById(id + "-" + index)?.scrollIntoView({ block: "nearest" });
    });
  }

  function choose(index: number) {
    onChange(options[index]);
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown": highlight(open ? Math.min(last, active + 1) : selected); break;
      case "ArrowUp": highlight(open ? Math.max(0, active - 1) : selected); break;
      case "Home": highlight(0); break;
      case "End": highlight(last); break;
      case "Escape": setActive(null); break;
      case "Enter":
      case " ": if (open) choose(active); else highlight(selected); break;
      default: {
        if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey) return;
        const start = (active ?? selected) + 1;
        const match = [...options.slice(start), ...options.slice(0, start)]
          .find(topic => (topic || "All topics").toLowerCase().startsWith(event.key.toLowerCase()));
        if (match === undefined) return;
        highlight(options.indexOf(match));
      }
    }
    event.preventDefault();
  }

  return (
    <div className="topic-filter" ref={root}>
      <button ref={trigger} type="button" role="combobox" aria-label="Filter by topic"
        aria-controls={id} aria-expanded={open} aria-haspopup="listbox"
        aria-activedescendant={open ? id + "-" + active : undefined}
        onKeyDown={navigate} onBlur={() => setActive(null)}
        onClick={() => open ? setActive(null) : highlight(selected)}>
        <SlidersHorizontal size={17} aria-hidden />
        <span>{value || "All topics"}</span>
        <ChevronDown size={16} aria-hidden />
      </button>
      <ul id={id} role="listbox" aria-label="Topics" aria-hidden={!open}
        onMouseDown={event => event.preventDefault()}>
        {options.map((topic, index) => (
          <li key={topic} id={id + "-" + index} role="option"
            aria-selected={topic === value} data-active={active === index}
            onPointerMove={() => setActive(index)} onClick={() => choose(index)}>
            {topic || "All topics"}
            {topic === value && <Check size={16} strokeWidth={2.5} aria-hidden />}
          </li>
        ))}
      </ul>
    </div>
  );
}
