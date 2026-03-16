import Link from "next/link";
import { CodeBlock } from "@/components/ui/code-block";
import { CodeWindow } from "@/components/ui/code-window";
import { ActionsBar } from "./_actions-bar";

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }

  if (total > 100) {
    console.log("discount applied");
    total = total * 0.9;
  }

  // TODO: handle tax calculation
  // TODO: handle currency conversion

  return total;
}`;

const leaderboardRows = [
  {
    rank: 1,
    score: "1.2",
    code: [
      'eval(prompt("enter code"))',
      "document.write(response)",
      "// trust the user lol",
    ],
    lang: "javascript",
    rankColor: "text-accent-amber" as const,
  },
  {
    rank: 2,
    score: "1.8",
    code: [
      "if (x == true) { return true; }",
      "else if (x == false) { return false; }",
      "else { return !false; }",
    ],
    lang: "typescript",
    rankColor: "text-text-secondary" as const,
  },
  {
    rank: 3,
    score: "2.1",
    code: ["SELECT * FROM users WHERE 1=1", "-- TODO: add authentication"],
    lang: "sql",
    rankColor: "text-text-secondary" as const,
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center gap-8 px-10 pt-20 pb-0">
      {/* Hero */}
      <section className="flex flex-col items-center gap-3">
        <h1 className="flex items-center gap-3">
          <span className="text-4xl font-bold text-accent-green">$</span>
          <span className="text-4xl font-bold text-text-primary">
            paste your code. get roasted.
          </span>
        </h1>
        <p className="text-sm text-text-secondary">
          {"// "}drop your code below and we&apos;ll rate it — brutally honest
          or full roast mode
        </p>
      </section>

      {/* Code Editor */}
      <CodeWindow className="w-full max-w-[780px]">
        <CodeBlock code={sampleCode} lang="javascript" className="h-[360px]" />
      </CodeWindow>

      {/* Actions Bar */}
      <div className="w-full max-w-[780px]">
        <ActionsBar />
      </div>

      {/* Footer Stats */}
      <div className="flex items-center gap-6 text-caption text-text-tertiary">
        <span>2,847 codes roasted</span>
        <span>·</span>
        <span>avg score: 4.2/10</span>
      </div>

      {/* Spacer */}
      <div className="h-[60px]" />

      {/* Leaderboard Preview */}
      <section className="flex w-full max-w-[960px] flex-col gap-6">
        {/* Title Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-accent-green">{"//"}</span>
            <span className="text-sm font-bold text-text-primary">
              shame_leaderboard
            </span>
          </div>
          <Link
            href="/leaderboard"
            className="border border-border-primary px-3 py-1.5 text-caption text-text-secondary transition-colors hover:border-border-hover hover:text-text-hover"
          >
            $ view_all &gt;&gt;
          </Link>
        </div>

        <p className="text-body text-text-tertiary">
          {"// "}the worst code on the internet, ranked by shame
        </p>

        {/* Table */}
        <div className="flex flex-col border border-border-primary">
          {/* Table Header */}
          <div className="flex h-10 items-center gap-6 border-b border-border-primary bg-surface px-5">
            <div className="w-[50px]">
              <span className="text-caption font-medium text-text-tertiary">
                #
              </span>
            </div>
            <div className="w-[70px]">
              <span className="text-caption font-medium text-text-tertiary">
                score
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-caption font-medium text-text-tertiary">
                code
              </span>
            </div>
            <div className="w-[100px]">
              <span className="text-caption font-medium text-text-tertiary">
                lang
              </span>
            </div>
          </div>

          {/* Table Rows */}
          {leaderboardRows.map((row, i) => (
            <div
              key={row.rank}
              className={`flex items-center gap-6 px-5 py-4 ${
                i < leaderboardRows.length - 1
                  ? "border-b border-border-primary"
                  : ""
              }`}
            >
              <div className="w-[50px]">
                <span className={`text-caption ${row.rankColor}`}>
                  {row.rank}
                </span>
              </div>
              <div className="w-[70px]">
                <span className="text-caption font-bold text-accent-red">
                  {row.score}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                {row.code.map((line) => (
                  <span
                    key={line}
                    className={`text-caption ${
                      line.startsWith("//") || line.startsWith("--")
                        ? "text-text-secondary"
                        : "text-text-primary"
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </div>
              <div className="w-[100px]">
                <span className="text-caption text-text-secondary">
                  {row.lang}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fade Hint */}
        <div className="flex justify-center pb-4">
          <span className="text-caption text-text-tertiary">
            showing top 3 of 2,847 ·{" "}
            <Link
              href="/leaderboard"
              className="transition-colors hover:text-text-hover"
            >
              view full leaderboard &gt;&gt;
            </Link>
          </span>
        </div>
      </section>
    </main>
  );
}
