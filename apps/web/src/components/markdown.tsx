import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Renders Markdown only; raw HTML in a post is not executed. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-nx">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
