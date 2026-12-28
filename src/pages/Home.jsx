import { useText } from "../i18n/language";
import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import confetti from "canvas-confetti";
import { ChevronDown } from "lucide-react";
import { makeResult } from "../utils/helpers";
import ModePicker from "../components/ModePicker";
import NameEditor from "../components/NameEditor";
import Settings, { NumberRange } from "../components/Settings";
import Wheel from "../components/Wheel";
import Results from "../components/Results";
import AdSlot from "../components/AdSlot";
import dice from "../assets/dice.svg";
import cards from "../assets/cards.svg";

export default function Home() {
  const t = useText();
  const { members, history, setHistory } = useOutletContext();
  const [config, setConfig] = useState({
    mode: "teams", basis: "groups", amount: 4, leaders: false,
    winners: 3, reserves: 0, taskText: "", columns: 4, randomGaps: false,
    minimum: 1, maximum: 100, quantity: 5, unique: true, sorted: false,
  });
  const [busy, setBusy] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  const output = useRef(null);
  const input = useRef(null);
  const canvas = useRef(null);
  const celebrate = useRef(null);
  useEffect(() => {
    celebrate.current = confetti.create(canvas.current, { resize: true, disableForReducedMotion: true });
    return () => celebrate.current.reset();
  }, []);
  const active = members.filter(member => member.status);
  const size = active.length;
  const { mode } = config;
  const minimumNames = mode === "numbers" ? 0 : ["teams", "versus", "order"].includes(mode) ? 2 : 1;
  const limit = size || 999;
  const winners = config.winners === "" ? "" : Math.min(config.winners, limit);
  const options = {
    ...config, winners,
    amount: config.amount === "" ? "" : Math.min(config.amount, limit),
    reserves: config.reserves === "" ? "" : Math.min(config.reserves, limit - (winners || 1)),
  };

  function reset() {
    setError("");
    setResult(null);
    setRevision(value => value + 1);
  }

  function missing() {
    setError(minimumNames === 2 ? "missingTwo" : "missingOne");
    input.current.focus();
  }

  function update(patch) {
    reset();
    setConfig(current => ({ ...current, ...patch }));
  }

  function finish(next) {
    setResult(next);
    setHistory([next, ...history].slice(0, 20));
    if (mode === "picker") return;
    celebrate.current({
      particleCount: 58, spread: 65, startVelocity: 28, origin: { y: 0.72 }, ticks: 110,
      colors: ["#7c54ff", "#ffbb2e", "#35ceb3", "#ff7995"], disableForReducedMotion: true,
    });
    requestAnimationFrame(() => output.current?.scrollIntoView({
      block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    }));
  }

  function generate() {
    if (size < minimumNames) return missing();
    if (mode === "tasks" && !config.taskText.trim()) {
      setError("missingTasks");
      document.getElementById("tasks").focus();
      return;
    }
    finish(makeResult(active.map(member => member.name), options, t));
  }

  return (
    <>
      <div className="hero">
        <div>
          <h1>{t.hero} <span className="accent">{t.heroAccent}<svg viewBox="0 0 122 13" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 10Q50 -4 120 7Q58 4 3 13Z" fill="currentColor"/>
          </svg></span></h1>
          <p>{t.tagline}</p>
        </div>
        <img src={dice} alt="" width="452" height="174" />
      </div>
      <ModePicker mode={mode} disabled={busy} choose={next => {
        if (next !== mode) update({ mode: next });
      }} />
      <div className="workspace">
        {mode === "numbers"
          ? <NumberRange config={options} update={update} />
          : <NameEditor inputRef={input} error={error && error !== "missingTasks" ? t[error] : ""} reset={reset} disabled={busy} />}
        <div className="mode-host" key={mode}>
          {mode === "picker"
            ? <Wheel key={revision} members={active} busy={busy} setBusy={setBusy} repeat={repeat} setRepeat={setRepeat}
                missing={missing} finish={finish} clear={() => setResult(null)} />
            : <Settings config={options} size={size} generate={generate} update={update}
                error={error === "missingTasks" ? t[error] : ""} />}
        </div>
      </div>
      <div ref={output} className="output">
        {result ? <Results result={result} again={mode === "picker" ? undefined : generate} />
          : <div className="empty-result">
            <img src={cards} width="106" height="82" alt="" />
            <div><h2>{t.emptyTitle}</h2><p>{t.emptyHint}</p></div>
          </div>}
      </div>
      <AdSlot />
      <canvas className="confetti" ref={canvas} aria-hidden="true" />
      <section className="faq">
        <h2>{t.faqTitle}</h2>
        {t.faq.map(([question, answer], index) => <details key={index}>
          <summary>{question}<ChevronDown /></summary>
          <p>{answer}</p>
        </details>)}
      </section>
    </>
  );
}
