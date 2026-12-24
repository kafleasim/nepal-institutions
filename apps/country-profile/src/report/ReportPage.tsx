import { useLocation } from "react-router-dom";

// Nepal fork: the combined report is a self-contained HTML file built in the Workstreams repo
// (md2html + web_enhance.py) and copied to public/nepal/report/index.html. Shown in an iframe so it
// keeps its own contents sidebar, Part A/B tabs and table styling; the site header stays on top.
// A hash on the site URL (/report#part-b, /report#b-new-rules) is passed through to the report.
export function ReportPage() {
  const { hash } = useLocation();
  const src = `${import.meta.env.BASE_URL}nepal/report/index.html${hash}`;
  return (
    <iframe
      key={src}
      src={src}
      title="Why Nepal's public investment underdelivers"
      className="block h-full w-full border-0"
    />
  );
}
