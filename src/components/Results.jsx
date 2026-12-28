import { useText } from "../i18n/language";
import { useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import PropTypes from "prop-types";
import { Copy, Crown, FileSpreadsheet, ImageDown, Minus, Plus, Presentation, Printer, RefreshCw, Search, Trophy } from "lucide-react";
import { groupTitle, resultText } from "../utils/helpers";
import { download, downloadResult } from "../utils/files";
import Dialog from "./Dialog";

function ResultGrid({ result, query = "", captureRef }) {
  const t = useText();
  const { mode, groups, leaders } = result;
  const match = name => name.toLowerCase().includes(query.trim().toLowerCase());
  const filtered = query.trim() && (mode === "order" || mode === "picker");
  return <div ref={captureRef} className={"results-grid " + mode}>
    {groups.map((group, index) => group.some(match) && <article className="group" key={index}>
      <h3>{groupTitle(mode, index, group.length, t)}<span>{t.people(group.length)}</span></h3>
      <ol>
        {group.map((name, i) => (!filtered || match(name)) && <li key={i}>
          <span className="rank">{mode === "versus" ? (i ? "B" : "A") : i + 1}</span>
          <span className={query.trim() && match(name) ? "highlight" : ""}>{name}</span>
          {leaders && !i && <span className="leader"><Crown />{t.leader}</span>}
        </li>)}
      </ol>
    </article>)}
    {!groups.some(group => group.some(match)) && <p role="status">{t.noName}</p>}
  </div>;
}

ResultGrid.propTypes = { result: PropTypes.object, query: PropTypes.string, captureRef: PropTypes.object };

function PresentationView({ result, close }) {
  const t = useText();
  const [search, setSearch] = useState("");
  const [size, setSize] = useState(22);
  return <Dialog title={t.presentation} className="presentation" close={close}>
    <div className="between">
      <label className="search">
        <Search /><input type="search" aria-label={t.searchResults} placeholder={t.searchName} value={search}
          onChange={event => setSearch(event.target.value)} />
      </label>
      <div className="stepper">
        <button aria-label={t.smaller} disabled={size <= 16} onClick={() => setSize(size - 2)}><Minus /></button>
        <b>{size}</b>
        <button aria-label={t.bigger} disabled={size >= 36} onClick={() => setSize(size + 2)}><Plus /></button>
      </div>
    </div>
    <div className="projection" style={{ fontSize: size }} key={search}>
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
      const scale = Math.min(2, 15000 / node.scrollHeight, Math.sqrt(15000000 / (node.scrollWidth * node.scrollHeight)));
      if (scale < 0.75) throw new Error();
      const canvas = await capture(node, {
        x: -17, y: 4, width: node.offsetWidth + 34, height: node.offsetHeight + 13,
        scale, backgroundColor: getComputedStyle(node).backgroundColor, logging: false,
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

  return <section className="panel results" aria-label={t.results}>
    <div className="between result-bar">
      <h2><span className="tile"><Trophy /></span>{result.mode === "picker" ? t.drawResults : t.results}</h2>
      {again && <button className="btn again" onClick={again}><RefreshCw />{t.again}</button>}
      <div className="row">
        <button className="btn" onClick={copy}><Copy />{t.copy}</button>
        <button className="btn" disabled={exporting} onClick={image}><ImageDown />{exporting ? t.processing : "PNG"}</button>
        <button className="btn" onClick={() => downloadResult(result, t)}><FileSpreadsheet />CSV</button>
        <button className="btn" aria-label={t.print} title={t.print} onClick={() => window.print()}><Printer /></button>
        <button className="btn" aria-label={t.presentation} title={t.presentation} onClick={() => setPresent(true)}><Presentation /></button>
      </div>
    </div>
    <ResultGrid result={result} captureRef={content} />
    {present && <PresentationView result={result} close={() => setPresent(false)} />}
    {manual && <Dialog title={t.copyTitle} close={() => setManual("")}>
      <p>{t.copyHintManual}</p>
      <textarea className="input" rows="8" aria-label={t.resultText} readOnly onFocus={event => event.target.select()} value={manual} />
    </Dialog>}
  </section>;
}

Results.propTypes = { result: PropTypes.object.isRequired, again: PropTypes.func };
