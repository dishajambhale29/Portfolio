import { motion, useReducedMotion } from "framer-motion";

const lines = [
  [{ kind: "key", text: "@Service" }],
  [
    { kind: "key", text: "public class " },
    { kind: "type", text: "AppointmentService" },
    { kind: "plain", text: " {" },
  ],
  [],
  [
    { kind: "plain", text: "    " },
    { kind: "key", text: "public " },
    { kind: "type", text: "Visit " },
    { kind: "plain", text: "book(" },
    { kind: "type", text: "Patient " },
    { kind: "plain", text: "patient) {" },
  ],
  [{ kind: "plain", text: "        queue.enqueue(patient);" }],
  [
    { kind: "plain", text: "        " },
    { kind: "key", text: "return " },
    { kind: "plain", text: "scheduler.confirm(patient);" },
  ],
  [{ kind: "plain", text: "    }" }],
  [{ kind: "plain", text: "}" }],
];

const chips = ["React.js", "Java", "Spring Boot", "MySQL"];

const tokenClass = {
  key: "text-accent",
  type: "text-ink",
  plain: "text-ink",
};

export function CodePanel() {
  const reduce = useReducedMotion();

  return (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-[0_18px_50px_-36px_rgba(17,24,39,0.45)]">
        <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5 sm:px-4 sm:py-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="ml-2 truncate font-mono text-[11px] text-muted">
            AppointmentService.java
          </span>
        </div>
        <div className="overflow-x-auto px-3.5 py-4 sm:px-5 sm:py-5" aria-hidden="true">
          <div className="min-w-[22rem] font-mono text-[11.5px] leading-6 sm:min-w-[26rem] sm:text-[12.5px] sm:leading-7">
            {lines.map((tokens, index) => (
              <motion.div
                key={index}
                className="grid grid-cols-[2rem_1fr] gap-3"
                initial={reduce ? false : { opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 0.08 * index }}
              >
                <span className="text-right text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  {tokens.length === 0 ? "\u00a0" : null}
                  {tokens.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={tokenClass[token.kind]}>
                      {token.text}
                    </span>
                  ))}
                  {index === lines.length - 1 ? <span className="caret" /> : null}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies in focus">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
          >
            {chip}
          </li>
        ))}
      </ul>
    </div>
  );
}
