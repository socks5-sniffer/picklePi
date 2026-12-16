import { kitItems } from "../data/kit";

export const byId = new Map(kitItems.map(item => [item.id, item]));

export function partsFor(build: { modules: number[]; screens?: number }) {
  const ids = build.modules.map(n => "MOD-" + String(n).padStart(3, "0"));
  if (build.screens) ids.push("TFT");
  return ids.map(id => byId.get(id)!);
}

export function partsText(build: Parameters<typeof partsFor>[0]) {
  return partsFor(build).map(item => [item.id, item.name, item.position, item.category].join(" ")).join(" ");
}
