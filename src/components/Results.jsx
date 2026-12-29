import { useText } from "../i18n/language";
import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import PropTypes from "prop-types";
import { Copy, Crown, FileSpreadsheet, ImageDown, Minus, MoveHorizontal, Plus, Presentation, Printer, RefreshCw, Search, Shuffle, Trophy } from "lucide-react";
import { resultText, seatCode, sectionTitle } from "../utils/helpers";
import { download, downloadResult } from "../utils/files";
import Dialog from "./Dialog";

function SeatMap({ captureRef, children }) {
  const t = useText();
  const localRef = useRef(null);
  const ref = captureRef ?? localRef;
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const map = ref.current;
    const observer = new ResizeObserver(() => setScrollable(map.scrollWidth > map.clientWidth));
    observer.observe(map);
    observer.observe(map.querySelector(".seat-plan"));
    return () => observer.disconnect();
  }, [ref]);
  return <>
    {scrollable && <small className="seat-hint"><MoveHorizontal />{t.scrollSeats}</small>}
    <div ref={ref} className="results-grid seats" tabIndex={scrollable ? 0 : undefined} role="region" aria-label={t.seatingChart}>
      {children}
    </div>
  </>;
}

SeatMap.propTypes = { captureRef: PropTypes.object, children: PropTypes.node };

function ResultGrid({ result, query = "", captureRef }) {
  const t = useText();
  const { mode, groups, leaders } = result;
  const search = query.trim().toLowerCase();
  const match = name => name.toLowerCase().includes(search);
  const filtered = search && ["order", "picker", "prizes"].includes(mode);
  if (mode === "numbers") return <div ref={captureRef} className="results-grid numbers">
    {groups[0].map((number, i) => match(number) &&
      <span className="number-ball" style={{ "--index": Math.min(i, 12) }} key={i}>{number}</span>)}
    {!groups[0].some(match) && <p role="status">{t.noNumber}</p>}
  </div>;
  if (mode === "seats") return <SeatMap captureRef={captureRef}>
    {search && !groups.some(row => row.some(match)) && <p role="status">{t.noName}</p>}
    <div className="front"><span>{t.front}</span></div>
    <div className="seat-plan" style={{ "--columns": groups[0].length }}>
      {groups.map((row, i) => <div className="seat-row" key={i}>
        {row.map((name, j) => <div className={"seat" + (name ? "" : " vacant")} key={j}
          style={{ "--index": Math.min(i + j, 12) }}>
          <small>{seatCode(i, j)}</small>
          <span className={search && match(name) ? "highlight" : ""}>{name || t.emptySeat}</span>
        </div>)}
      </div>)}
    </div>
  </SeatMap>;
  const visible = (group, index) => group.some(match) || (mode === "tasks" && match(result.tasks[index]));
  return <div ref={captureRef} className={"results-grid " + mode}>
    {groups.map((group, index) => visible(group, index) && <article className="group" key={index} style={{ "--index": Math.min(index, 8) }}>
      <h3>{sectionTitle(result, index, t)}<span>{t.people(group.length)}</span></h3>
      <ol>
        {group.map((name, i) => (!filtered || match(name)) && <li key={i} style={{ "--order": Math.min(i, 10) }}>
          <span className="rank">{mode === "versus" ? (i ? "B" : "A") : i + 1}</span>
          <span className={search && match(name) ? "highlight" : ""}>{name}</span>
          {leaders && !i && <span className="leader"><Crown />{t.leader}</span>}
        </li>)}
      </ol>
    </article>)}
    {!groups.some(visible) && <p role="status">{t.noName}</p>}
  </div>;
}

ResultGrid.propTypes = { result: PropTypes.object, query: PropTypes.string, captureRef: PropTypes.object };

function PresentationView({ result, close }) {
  const t = useText();
  const [search, setSearch] = useState("");
  const [size, setSize] = useState(22);
  const searchHint = result.mode === "numbers" ? t.numberSearch : result.mode === "tasks" ? t.taskSearch : t.searchName;
  const projection = useRef(null);
  useEffect(() => {
    if (result.mode === "seats" && search.trim()) {
      projection.current.querySelector(".seat .highlight")?.closest(".seat").scrollIntoView({ block: "nearest", inline: "center" });
    }
  }, [result.mode, search, size]);
  return <Dialog title={t.presentation} className="presentation" close={close}>
    <div className="between">
      <label className="search">
        <Search /><input type="search" aria-label={searchHint === t.searchName ? t.searchResults : searchHint}
          placeholder={searchHint} value={search}
          onChange={event => setSearch(event.target.value)} />
      </label>
      <div className="stepper">
        <button aria-label={t.smaller} disabled={size <= 16} onClick={() => setSize(size - 2)}><Minus /></button>
        <b>{size}</b>
        <button aria-label={t.bigger} disabled={size >= 36} onClick={() => setSize(size + 2)}><Plus /></button>
      </div>
    </div>
    <div ref={projection} className="projection" style={{ fontSize: size }} key={search}>
      <ResultGrid result={result} query={search} />
    </div>
  </Dialog>;
}

PresentationView.propTypes = { result: PropTypes.object, close: PropTypes.func };

export default function Results({ result, again }) {
  const t = useText();
  const { notify } = useOutletContext();
  const [exporting, setExporting] = useState(false);
  const [manual, setManual] = useState("");
  const [present, setPresent] = useState(false);
  const content = useRef(null);
  const { mode } = result;
  const bulk = result.groups.reduce((sum, group) => sum + group.length, 0) > 100;
  const title = mode === "picker" ? t.drawResults : ["prizes", "seats", "tasks", "numbers"].includes(mode) ? t.modes[mode] : t.results;

  async function copy() {
    const text = resultText(result, t);
    try {
      await navigator.clipboard.writeText(text);
      notify(t.copied);
    } catch {
      setManual(text);
    }
  }

  async function image() {
    setExporting(true);
    try {
      const { default: capture } = await import("html2canvas");
      const node = content.current;
      if (!node) return;
      const width = node.scrollWidth;
      const scale = Math.min(2, 15000 / node.scrollHeight, Math.sqrt(15000000 / (width * node.scrollHeight)));
      if (scale < 0.75) throw new Error();
      const canvas = await capture(node, {
        x: -17, y: 4, width: width + 34, height: node.offsetHeight + 13,
        scale, backgroundColor: getComputedStyle(node).backgroundColor, logging: false,
        onclone: (doc, element) => {
          doc.body.classList.add("exporting");
          element.style.width = width + "px";
          element.scrollLeft = 0;
        },
      });
      const blob = await new Promise(resolve => canvas.toBlob(resolve));
      if (!blob) throw new Error();
      download(blob, t.resultFile + ".png");
    } catch {
      notify(t.imageError, true);
    } finally {
      setExporting(false);
    }
  }

  return <section className="panel results" aria-label={title}>
    <div className="between result-bar">
      <h2><span className="tile"><Trophy /></span>{title}</h2>
      {again && <button className="btn again" onClick={again}><RefreshCw />{mode === "prizes" || mode === "numbers" ? t.redraw : t.again}</button>}
      <div className="row">
        <button className="btn" onClick={copy}><Copy />{t.copy}</button>
        <button className="btn" disabled={exporting} onClick={image}><ImageDown />{exporting ? t.processing : "PNG"}</button>
        <button className="btn" onClick={() => downloadResult(result, t)}><FileSpreadsheet />CSV</button>
        <button className="btn" aria-label={t.print} title={t.print} onClick={() => window.print()}><Printer /></button>
        <button className="btn" aria-label={t.presentation} title={t.presentation} onClick={() => setPresent(true)}><Presentation /></button>
      </div>
    </div>
    <div key={result.id} className={again ? (bulk ? "draw-cycle bulk-draw" : "draw-cycle") : "saved-result"}>
      {again && <div className="shuffle-deck" aria-hidden="true"><i /><i /><i><Shuffle /></i></div>}
      <ResultGrid result={result} captureRef={content} />
    </div>
    {present && <PresentationView result={result} close={() => setPresent(false)} />}
    {manual && <Dialog title={t.copyTitle} close={() => setManual("")}>
      <p>{t.copyHintManual}</p>
      <textarea className="input" rows="8" aria-label={t.resultText} readOnly onFocus={event => event.target.select()} value={manual} />
    </Dialog>}
  </section>;
}

Results.propTypes = { result: PropTypes.object.isRequired, again: PropTypes.func };
