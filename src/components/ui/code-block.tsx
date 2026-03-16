import type { BundledLanguage } from "shiki";
import { codeToHtml } from "shiki";

type CodeBlockProps = {
  code: string;
  lang: BundledLanguage;
  className?: string;
};

async function CodeBlock({ code, lang, className }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: "vesper",
  });

  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output is trusted (not user input)
    <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}

CodeBlock.displayName = "CodeBlock";

export { CodeBlock, type CodeBlockProps };
