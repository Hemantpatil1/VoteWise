import { useEffect, useState } from "react";

const KEY = "seg-checklist-v1";

export function useChecklist(ids: string[]) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(checked));
  }, [checked]);

  const toggle = (id: string) =>
    setChecked((c) => ({ ...c, [id]: !c[id] }));

  const reset = () => setChecked({});

  const completed = ids.filter((id) => checked[id]).length;
  const score = Math.round((completed / ids.length) * 100);

  return { checked, toggle, reset, completed, total: ids.length, score };
}
