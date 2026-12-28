import { useText } from "../i18n/language";
import { useEffect, useRef, useState } from "react";
import { Dices, Expand, RotateCcw } from "lucide-react";
import PropTypes from "prop-types";
import { uid } from "../utils/helpers";
import WinnerDialog from "./WinnerDialog";

const colors = ["#7042db", "#cf493c", "#128066", "#315fbf", "#b54394", "#ac6209", "#6544ae"];

export default function Wheel({ members, busy, setBusy, finish, missing, clear, repeat, setRepeat }) {
  const t = useText();
  // Hold the winning slice under the pointer until the next spin starts.
  const [slices, setSlices] = useState(members);
  const [drawn, setDrawn] = useState([]);
  const [announcing, setAnnouncing] = useState(false);
  const reveal = useRef(null);
  const [angle, setAngle] = useState(0);
  const timeout = useRef(null);
  const pool = repeat ? members : members.filter(member => !drawn.includes(member));
  const size = slices.length;
  const slice = 360 / (size || 1);
  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 3200;
  const done = !pool.length && members.length > 0;
  useEffect(() => () => clearTimeout(timeout.current), []);

  function reset() {
    setDrawn([]);
    setSlices(members);
    setAngle(0);
    clear();
  }

  function spin() {
    if (busy) return;
    if (!pool.length) return missing();
    setAnnouncing(false);
    setSlices(pool);
    const winner = Math.floor(Math.random() * pool.length);
    const stop = 360 - (winner + 0.5) * 360 / pool.length;
    setAngle(angle + 5 * 360 + (stop - angle % 360 + 360) % 360);
    setBusy(true);
    timeout.current = setTimeout(() => {
      const winners = [...drawn, pool[winner]];
      setDrawn(winners);
      setBusy(false);
      setAnnouncing(true);
      finish({ id: uid(), date: Date.now(), mode: "picker", groups: [winners.map(member => member.name)] });
    }, duration);
  }

  return (
    <section className="panel wheel-panel">
      <div className="between">
        <h2><span className="tile"><Dices /></span>{t.modes.picker}</h2>
        <button disabled={!drawn.length || busy} className="text-btn" onClick={reset}><RotateCcw />{t.restart}</button>
      </div>
      <div className="wheel-frame" aria-hidden="true">
        <div className="wheel" style={{
          background: size ? "conic-gradient(" + slices.map((_, i) => colors[i % colors.length] + " " + i * slice + "deg " + (i + 1) * slice + "deg").join(",") + ")" : undefined,
          transition: busy ? "transform " + duration + "ms cubic-bezier(.15,.66,.12,1)" : "none",
          transform: "rotate(" + angle + "deg)",
        }}>
          {size <= 24 && slices.map((member, i) => <span key={member.id} style={{
            transform: "rotate(" + ((i + 0.5) * slice - 90) + "deg)",
          }}>{size <= 15 ? member.name : i + 1}</span>)}
        </div>
        <div className="hub">{size}</div>
      </div>
      {!busy && drawn.length > 0 ? (
        <button className="wheel-message reveal-winner" ref={reveal} onClick={() => setAnnouncing(true)}
          title={t.showWinner} aria-label={t.showWinner + " · " + drawn.at(-1).name}>
          {t.winner} · {drawn.at(-1).name} <Expand />
        </button>
      ) : (
        <strong className="wheel-message" aria-live="polite">{busy ? t.spinning : size ? t.ready(size) : t.wheelEmpty}</strong>
      )}
      <div className="between">
        <span>{t.noRepeat}</span>
        <button role="switch" className="toggle" disabled={busy} aria-checked={!repeat} aria-label={t.noRepeat}
          onClick={() => { reset(); setRepeat(!repeat); }} />
      </div>
      <button className="btn primary launch" disabled={busy} onClick={done ? reset : spin}>
        {done ? <><RotateCcw />{t.drawAgain}</> : <><Dices />{busy ? t.spinBusy : t.spin}</>}
      </button>
      {announcing && <WinnerDialog
        name={drawn.at(-1).name}
        round={drawn.length}
        remaining={repeat ? null : pool.length}
        onSpin={spin}
        close={() => {
          setAnnouncing(false);
          requestAnimationFrame(() => reveal.current?.focus({ preventScroll: true }));
        }}
      />}
    </section>
  );
}
Wheel.propTypes = {
  members: PropTypes.array, busy: PropTypes.bool, setBusy: PropTypes.func, finish: PropTypes.func,
  missing: PropTypes.func, clear: PropTypes.func, repeat: PropTypes.bool, setRepeat: PropTypes.func,
};
