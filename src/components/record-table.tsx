"use client";

import { useMemo, useState } from "react";
import type { RecordRow } from "@/content/record";
import { useT } from "./link";

const filters = ["All", "Governmental", "Private"] as const;

export function RecordTable({ rows }: { rows: RecordRow[] }) {
  const t = useT();
  const p = t.projects;
  const label = { All: p.all, Governmental: t.common.governmental, Private: t.common.private };
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [expanded, setExpanded] = useState(false);
  const visible = useMemo(
    () => rows.filter((r) => filter === "All" || r.type === filter).sort((a, b) => b.sort.localeCompare(a.sort)),
    [rows, filter],
  );

  return (
    <div>
      <div role="group" aria-label={p.filterAria} className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? rows.length : rows.filter((r) => r.type === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className="rounded-xs bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-sage-100 aria-pressed:bg-forest-900 aria-pressed:text-white"
            >
              {label[f]} <span className="ms-1 font-mono text-xs font-medium tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-x-auto rounded-sm bg-white">
        <table className="w-full min-w-[52rem] border-collapse text-start text-[0.9375rem]">
          <caption className="sr-only">{p.caption}</caption>
          <thead>
            <tr className="rule border-b">
              {p.cols.map((h) => (
                <th key={h} scope="col" className="t-label px-5 py-4 text-start font-medium text-sage-600">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(expanded ? visible : visible.slice(0, 20)).map((r) => (
              <tr key={r.n} className="rule border-b last:border-b-0 hover:bg-paper/60">
                <td dir="ltr" className="px-5 py-3.5 text-left font-mono text-sm whitespace-nowrap text-sage-700 tabular-nums rtl:text-right">{r.year}</td>
                <th scope="row" className="px-5 py-3.5 text-start font-semibold text-forest-900">
                  {r.name}
                </th>
                <td className="px-5 py-3.5 text-sage-700">{r.client}</td>
                <td className="px-5 py-3.5 text-sage-700">{r.contractor}</td>
                <td className="px-5 py-3.5 text-sage-700">{r.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-sage-700">{p.anonymised}</p>
        {visible.length > 20 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="btn btn-dark btn-sm"
          >
            {expanded ? p.showFewer : p.showAll(visible.length)}
          </button>
        )}
      </div>
    </div>
  );
}
