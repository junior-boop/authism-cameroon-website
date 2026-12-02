import { useState, useEffect } from "react";
import { adminApi, type CountryVisitStat } from "../../lib/api";

const regionNames =
  typeof Intl !== "undefined" && "DisplayNames" in Intl
    ? new Intl.DisplayNames(["fr"], { type: "region" })
    : null;

function countryLabel(code: string | null): string {
  if (!code) return "Inconnu";
  try {
    return regionNames?.of(code) ?? code;
  } catch {
    return code;
  }
}

function BarRow({ label, count, max }: { label: string; count: number; max: number }) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3 py-2.5">
      <p className="w-32 sm:w-48 text-sm text-gray-700 truncate shrink-0" title={label}>{label}</p>
      <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full bg-[#00bcd4] rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 text-right text-xs font-semibold text-gray-500 shrink-0">{count}</span>
    </div>
  );
}

export default function AdminCountryViews({ token, limit = 10 }: { token: string; limit?: number }) {
  const [stats, setStats] = useState<CountryVisitStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi(token).stats.countries(limit)
      .then(setStats)
      .finally(() => setLoading(false));
  }, [limit]);

  if (loading) {
    return (
      <div className="divide-y divide-gray-100">
        {Array.from({ length: limit }, (_, i) => i).map((i) => (
          <div key={i} className="flex items-center gap-3 py-2.5 animate-pulse">
            <div className="w-32 sm:w-48 h-3 bg-gray-200 rounded shrink-0" />
            <div className="flex-1 h-2 bg-gray-100 rounded-full" />
            <div className="w-10 h-3 bg-gray-100 rounded shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  if (stats.length === 0) {
    return (
      <p className="py-10 text-center text-gray-400 text-sm">
        Aucune visite enregistrée pour l'instant.
      </p>
    );
  }

  const max = stats[0]?.count ?? 0;

  return (
    <div className="divide-y divide-gray-100">
      {stats.map((s) => (
        <BarRow key={s.country ?? "unknown"} label={countryLabel(s.country)} count={s.count} max={max} />
      ))}
    </div>
  );
}
