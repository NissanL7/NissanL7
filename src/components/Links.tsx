import { byId } from "../data";

export default function Links({ id }: { id: string }) {
  const p = byId(id);
  return (
    <p className="links">
      <a className="btn btn-solid" href={p.url} target="_blank" rel="noreferrer">
        Visit live<span className="sr-only"> — {p.name} (opens in a new tab)</span> <span aria-hidden>↗</span>
      </a>
      {p.repo && (
        <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
          Source
        </a>
      )}
      <span className="url">{p.url.replace("https://", "")}</span>
    </p>
  );
}
