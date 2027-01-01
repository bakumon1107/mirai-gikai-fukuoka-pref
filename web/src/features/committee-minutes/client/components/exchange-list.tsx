import Link from "next/link";
import { Fragment } from "react";
import type { CommitteeExchange } from "../../shared/types";

type Props = {
  exchanges: CommitteeExchange[];
  /** 氏名 → 議員ページのスラッグ。ある人だけリンクにする */
  memberSlugs?: Record<string, string>;
};

function Label({ children, tone }: { children: string; tone: "q" | "a" }) {
  return (
    <span
      className={`mt-0.5 h-fit w-fit shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
        tone === "q"
          ? "bg-mirai-gradient-start text-primary-accent"
          : "bg-white text-mirai-text-secondary border border-mirai-border"
      }`}
    >
      {children}
    </span>
  );
}

/** 議題の主な質疑を「問・答」の組で並べる。答弁のないものは「意見」として出す */
export function ExchangeList({ exchanges, memberSlugs = {} }: Props) {
  if (exchanges.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-xs font-bold text-mirai-text-secondary">主な質疑</h4>
      <ul className="flex flex-col gap-3">
        {exchanges.map((exchange) => (
          <li
            key={exchange.question}
            className="flex flex-col gap-2 rounded-xl bg-mirai-surface-grouped px-4 py-3 text-sm leading-relaxed"
          >
            <div className="flex gap-2">
              <Label tone="q">{exchange.answer ? "問" : "意見"}</Label>
              <div>
                {exchange.questioners.length > 0 && (
                  <p className="text-xs leading-6 text-mirai-text-secondary">
                    {exchange.questioners.map((name, i) => (
                      <Fragment key={name}>
                        {i > 0 && "・"}
                        {memberSlugs[name] ? (
                          <Link
                            href={`/members/${memberSlugs[name]}`}
                            className="underline decoration-dotted underline-offset-2 hover:text-primary-accent"
                          >
                            {name} 議員
                          </Link>
                        ) : (
                          `${name} 議員`
                        )}
                      </Fragment>
                    ))}
                  </p>
                )}
                <p className="font-medium text-mirai-text">
                  {exchange.question}
                </p>
              </div>
            </div>
            {exchange.answer && (
              <div className="flex gap-2">
                <Label tone="a">答</Label>
                <p className="text-mirai-text-secondary">{exchange.answer}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
