import { useState } from "react";
import { useApp } from "../lib/app";
import { PRESETS, preset } from "../lib/dates";
import { DateField } from "./ui";

/** value: {from,to,key}; presets + custom dates */
export default function RangePicker({ value, onChange }) {
  const { t } = useApp(); const [custom, setCustom] = useState(value.key === "custom");
  return (
    <div className="no-print flex w-full min-w-0 flex-wrap items-end gap-2 sm:w-auto">
      <div className="range-presets grid w-full min-w-0 grid-cols-4 gap-1 rounded-xl bg-soft p-1 sm:flex sm:w-auto">
        {PRESETS.map((k) => <button key={k} onClick={() => { setCustom(false); onChange({ ...preset(k), key: k }); }} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-bold ${value.key === k ? "bg-card text-pri shadow-sm" : "text-mute hover:text-ink"}`}>{t(`range.${k}`)}</button>)}
        <button onClick={() => { setCustom(true); onChange({ ...value, key: "custom" }); }} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-bold ${custom ? "bg-card text-pri shadow-sm" : "text-mute hover:text-ink"}`}>{t("range.custom")}</button>
      </div>
      {custom && <><div className="min-w-0 flex-1 sm:w-40 sm:flex-none"><DateField value={value.from} onChange={(v) => onChange({ ...value, from: v, key: "custom" })} aria-label={t("from")} /></div><div className="min-w-0 flex-1 sm:w-40 sm:flex-none"><DateField value={value.to} onChange={(v) => onChange({ ...value, to: v, key: "custom" })} aria-label={t("to")} /></div></>}
    </div>
  );
}
