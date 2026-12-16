import { useState } from "react";
import { Cpu, X } from "lucide-react";
import type { KitItem } from "../data/kit";
import { partsFor } from "../lib/parts";
import type { Project } from "../types";
import Dialog from "./Dialog";

export function PartPhoto({ item }: { item: KitItem }) {
  return item.photos.length ? <img loading="lazy" src={item.photos[0]} alt="" /> : <Cpu size={42} />;
}

export function PartDialog({ item, onClose, children }: {
  item: KitItem; onClose: () => void; children?: React.ReactNode;
}) {
  return (
    <Dialog titleId="part-title" onClose={onClose}>
      <header className="dialog-header">
        <div>
          <p className="eyebrow">{item.id} · {item.position || "× " + item.quantity} · {item.status}</p>
          <h2 id="part-title">{item.name}</h2>
        </div>
        <button className="icon-button" aria-label="Close part" onClick={onClose}><X /></button>
      </header>
      <div className="p-5 space-y-4 text-sm leading-relaxed">
        <div className="flex gap-4 items-start flex-wrap">
          {item.photos.length > 0 && <div className="flex gap-2 flex-wrap">
            {item.photos.map((url, i) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={"Open full photo " + (i + 1)}>
                <img className="rounded-lg w-24" src={url} alt={item.name + " view " + (i + 1)} />
              </a>
            ))}
          </div>}
          <div className="space-y-2 flex-1 min-w-44">
            <p>{item.description}</p>
            {item.markings && <p className="muted">{item.markings}</p>}
            {item.notes && <p>{item.notes}</p>}
            {item.references?.map(ref => <a className="block underline muted" key={ref.url} href={ref.url} target="_blank" rel="noreferrer">{ref.title}</a>)}
          </div>
        </div>
        {children}
      </div>
    </Dialog>
  );
}

export function LessonKit({ kit }: { kit: NonNullable<Project["kit"]> }) {
  const [part, setPart] = useState<KitItem>();
  return (
    <section className="kit-panel">
      <h2>Gather your parts</h2>
      <p>Start with a Raspberry Pi, breadboard and jumpers. Select a part to see its markings.</p>
      <div className="part-list">
        {partsFor(kit).map(item => (
          <button key={item.id} onClick={() => setPart(item)}>
            <PartPhoto item={item} />
            <span><small>{item.id} · {item.position || "× " + kit.screens}</small>{item.name}</span>
          </button>
        ))}
      </div>
      {kit.extras.length > 0 && <p><strong>Also gather </strong>{kit.extras.join(" · ")}</p>}
      <details>
        <summary>Could we use an ESP32?</summary>
        <p>{kit.esp} The script below runs on a Pi. See Winter workshop → ESP32 for the MicroPython setup and a first example.</p>
      </details>
      {part && <PartDialog item={part} onClose={() => setPart(undefined)} />}
    </section>
  );
}
