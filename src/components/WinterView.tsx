import { useState } from "react";
import { ArrowRight, Check, Search, Snowflake } from "lucide-react";
import { curriculum } from "../data/curriculum";
import { kitItems, kitOverview, type KitItem } from "../data/kit";
import { remixes, type Remix } from "../data/remixes";
import { partsFor, partsText } from "../lib/parts";
import type { Project, UserProgress } from "../types";
import { PartDialog, PartPhoto } from "./LessonKit";
import { BuyGuide, EspGuide } from "./WinterGuides";


const projects = curriculum.filter(p => p.kit);
const shelves = ["Build nights", "Parts box", "Remix cards", "To buy", "ESP32"] as const;
type Shelf = typeof shelves[number];
const tracks = [
  ["Quick wins", "Start with one button. Switch jobs after each round.", 16, 17, 18, 19, 20],
  ["Play together", "Try a race, record a rhythm or pilot a sleigh.", 21, 22, 23, 24, 25],
  ["Tiny screens", "Start with a postcard on one TFT. Finish with two secret views.", 26, 27, 28, 29, 30],
  ["Analog arcade", "Wire the MCP3008 once. Unplug before swapping controls.", 34, 35, 38, 40, 36],
  ["Kitchen table science", "Make a prediction and trade jobs for the second trial. Bring the MCP3008.", 31, 32, 33, 37, 39],
  ["Cardboard engineering", "Build a railway, race a sled or measure a pretend snowfall.", 41, 42, 43, 44, 45],
] as const;
const buildByLevel = new Map(projects.map(p => [p.level, p]));
const categories = Array.from(new Set(kitItems.map(item => item.category)));
const matches = (text: string, search: string) => text.toLowerCase().includes(search.toLowerCase().trim());

function Idea({ idea }: { idea: Remix }) {
  return (
    <section className="kit-panel">
      <small>{partsFor(idea).map(p => p.id === "TFT" ? "TFT × " + idea.screens : p.id).join(" · ")}</small>
      <h3>{idea.title}</h3>
      <p>{partsFor(idea).map(p => p.name).join(" + ")}</p>
      <p className="idea-goal">{idea.challenge}</p>
      {idea.extra && <p>{idea.extra}</p>}
      <p><strong>How to test it </strong>{idea.test}</p>
    </section>
  );
}

function Safety() {
  return <p className="winter-safety">Remixes are design challenges. Check exact pinouts and 3.3 V logic with an adult before wiring. Unplug first. Pi analog inputs need an ADC. Use level conversion, LED resistors and output drivers where required. Leave the gas boards, laser and relay unpowered.</p>;
}

type Props = { onSelectProject: (id: string) => void; progress: UserProgress };

export default function WinterView({ onSelectProject, progress }: Props) {
  const [shelf, setShelf] = useState<Shelf>("Build nights");
  const [part, setPart] = useState<KitItem>();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  function show(next: Shelf) {
    setShelf(next);
    setSearch("");
    setCategory("");
    setPart(undefined);
  }
  const filtered = kitItems.filter(item => (!category || item.category === category) &&
    matches([item.id, item.name, item.markings, item.category, item.position, item.description, item.status].join(" "), search));
  const ideas = remixes.filter(idea => matches([idea.title, idea.challenge, idea.extra, partsText(idea)].join(" "), search));
  const related = part ? projects.filter(p => partsFor(p.kit!).includes(part)) : [];
  const suggestions = part ? remixes.filter(r => partsFor(r).includes(part)) : [];
  const isParts = shelf === "Parts box";

  function build(p: Project) {
    const done = progress.projectStatuses[p.id] === "Completed";
    return (
      <button key={p.id} className="build-row" onClick={() => onSelectProject(p.id)}>
        <PartPhoto item={partsFor(p.kit!)[0]} />
        <span><strong>{p.title}</strong>
          <small>#{p.level} · {p.content?.overview.estimatedTime} · {p.content?.overview.difficulty}/5 difficulty{p.kit?.screens ? " · TFT × " + p.kit.screens : ""}</small>
        </span>
        {done ? <Check aria-label="Completed" /> : <ArrowRight size={16} />}
      </button>
    );
  }

  return (
    <div className="winter">
      <header className="home-heading">
        <div>
          <p className="eyebrow"><Snowflake size={15} /> BUILD TOGETHER</p>
          <h1>Winter workshop</h1>
          <p>{projects.length} guided Pi projects · {remixes.length} remix challenges · 40 modules, 2 screens and 5 ESP32s</p>
        </div>
        <a className="kit-overview" href={kitOverview} target="_blank" rel="noreferrer">Open kit photo ↗</a>
      </header>
      <nav className="stage-filters" aria-label="Winter workshop sections">
        {shelves.map(s => <button key={s} aria-pressed={s === shelf} onClick={() => show(s)}>{s}</button>)}
      </nav>
      {shelf === "Build nights" && <>
        <p className="winter-intro">Pick any project. One of you can wire while the other checks the labels and predicts what will happen. Swap for the next round.</p>
        <div className="winter-grid">
          {tracks.map(([name, description, ...levels], i) => (
            <section className="kit-panel" key={name}>
              <small>BUILD NIGHT 0{i + 1}</small>
              <h2>{name}</h2><p>{description}</p>
              <div>{levels.map(level => build(buildByLevel.get(level)!))}</div>
            </section>
          ))}
        </div>
      </>}
      {(isParts || shelf === "Remix cards") && <>
        <div className="catalog-controls">
          <label className="project-search">
            <Search size={16} />
            <input type="search" aria-label={"Search " + shelf} value={search} placeholder="Try MOD-038, joystick or TFT" onChange={e => setSearch(e.target.value)} />
          </label>
          {isParts && <select value={category} aria-label="Part category" onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>}
          <span className="muted text-sm" role="status">{isParts ? filtered.length + " entries" : ideas.length + " ideas"}</span>
        </div>
        {!(isParts ? filtered.length : ideas.length) && <button className="button-secondary" onClick={() => show(shelf)}>No matches · Clear filters</button>}
      </>}
      {isParts && <>
        <p className="winter-intro">Select a part for close-ups and project matches. R and C mark the row and column in the kit photo. The cups and buzzers share example photos.</p>
        <div className="parts-grid">
          {filtered.map(item => (
            <button key={item.id} onClick={() => setPart(item)}>
              <PartPhoto item={item} />
              <span><small>{item.id} · {item.position || "× " + item.quantity}</small><strong>{item.name}</strong>
                {item.status !== "Identified" && <em>{item.status}</em>}
              </span>
            </button>
          ))}
        </div>
      </>}
      {shelf === "Remix cards" && <>
        <Safety />
        <div className="winter-grid">{ideas.map(idea => <Idea key={idea.title} idea={idea} />)}</div>
      </>}
      {shelf === "To buy" && <BuyGuide />}
      {shelf === "ESP32" && <EspGuide />}
      {part && <PartDialog item={part} onClose={() => setPart(undefined)}>
        {part.id.startsWith("ESP") ? <button className="button-secondary" onClick={() => show("ESP32")}>Open ESP32 setup</button> : <>
          {related.length > 0 && <div><h3 className="font-semibold">Guided builds</h3>{related.map(build)}</div>}
          <h3 className="font-semibold">Remix ideas</h3>
          <Safety />
          {suggestions.map(idea => <Idea key={idea.title} idea={idea} />)}
        </>}
      </PartDialog>}
    </div>
  );
}
