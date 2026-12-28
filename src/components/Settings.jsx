import { useText } from "../i18n/language";
import PropTypes from "prop-types";
import { Armchair, ClipboardList, Crown, Gift, Grid2X2, Hash, ListOrdered, Minus, Plus, Shuffle, SlidersHorizontal, Sparkles, Swords, UsersRound } from "lucide-react";
import { groupCount, numberError, numberLimit, parseNames } from "../utils/helpers";
import { ModeIcon } from "./ModePicker";

function Stepper({ id, label, value, min = 1, max, change }) {
  const t = useText();
  const clamp = n => Math.max(min, Math.min(max, Math.floor(n)));
  return <div className="between">
    <label htmlFor={id}>{label}</label>
    <div className="stepper" role="group" aria-label={label}>
      <button aria-label={t.minus} disabled={value <= min} onClick={() => change(clamp(value - 1))}><Minus /></button>
      <input id={id} type="number" inputMode="numeric" min={min} max={max} value={value}
        onChange={event => change(event.target.value === "" ? "" : clamp(event.target.valueAsNumber))}
        onBlur={() => { if (value === "") change(min); }} />
      <button aria-label={t.plus} disabled={value >= max} onClick={() => change(clamp(Number(value) + 1))}><Plus /></button>
    </div>
  </div>;
}
Stepper.propTypes = {
  id: PropTypes.string, label: PropTypes.string, value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  min: PropTypes.number, max: PropTypes.number, change: PropTypes.func,
};

function Option({ label, checked, change, icon }) {
  return <div className="between option">
    <span className="row">{icon}{label}</span>
    <button className="toggle" role="switch" aria-checked={checked} aria-label={label} onClick={() => change(!checked)} />
  </div>;
}
Option.propTypes = { label: PropTypes.string, checked: PropTypes.bool, change: PropTypes.func, icon: PropTypes.node };

export function NumberRange({ config, update }) {
  const t = useText();
  const { minimum, maximum } = config;
  return <section className="panel range-panel">
    <h2><span className="tile"><Hash /></span>{t.numberRange}</h2>
    <p>{t.rangeHint}</p>
    <div className="range-inputs">
      {["minimum", "maximum"].map(field => <label key={field}>
        {t[field]}
        <input className="input" value={config[field]} type="number" step="1"
          onChange={event => update({ [field]: event.target.value === "" ? "" : event.target.valueAsNumber })} />
      </label>)}
    </div>
    <div>
      <div className="label">{t.rangePresets}</div>
      <div className="segmented" role="group" aria-label={t.rangePresets}>
        {[10, 100, 1000].map(end => <button key={end} aria-pressed={minimum === 1 && maximum === end}
          onClick={() => update({ minimum: 1, maximum: end })}>1 – {end.toLocaleString(t.locale)}</button>)}
      </div>
    </div>
  </section>;
}
NumberRange.propTypes = { config: PropTypes.object, update: PropTypes.func };

const actions = {
  teams: [Shuffle, "makeTeams"], versus: [Swords, "makePairs"], order: [ListOrdered, "shuffle"],
  prizes: [Gift, "drawPrizes"], tasks: [ClipboardList, "assignTasks"],
  seats: [Armchair, "arrange"], numbers: [Hash, "drawNumbers"],
};

export default function Settings({ config, update, size, generate, error }) {
  const t = useText();
  const { mode, amount, basis, leaders, winners, reserves, taskText, columns, randomGaps, unique, sorted, quantity } = config;
  const [Icon, action] = actions[mode];
  const count = groupCount(size, basis, amount);
  const byGroup = basis === "groups";
  const limit = size || 999;
  const tasks = parseNames(taskText);
  const rows = columns ? Math.ceil(size / columns) : 0;
  const rangeError = mode === "numbers" && numberError(config);

  return (
    <section className="panel settings">
      <h2><span className="tile"><SlidersHorizontal /></span>{t.settings}</h2>
      {mode === "teams" && <>
        <div>
          <div className="label">{t.splitBy}</div>
          <div className="segmented" role="group" aria-label={t.splitBy}>
            <button aria-pressed={byGroup} onClick={() => update({ basis: "groups" })}><Grid2X2 />{t.groupCount}</button>
            <button aria-pressed={!byGroup} onClick={() => update({ basis: "size" })}><UsersRound />{t.groupSize}</button>
          </div>
        </div>
        <Stepper id="amount" label={byGroup ? t.groupCount : t.maxSize} value={amount} max={limit} change={value => update({ amount: value })} />
        <Option label={t.selectLeaders} icon={<Crown />} checked={leaders} change={value => update({ leaders: value })} />
        {count > 0 && <small className="summary" aria-live="polite">{t.summary(count, Math.floor(size / count), Math.ceil(size / count))}</small>}
      </>}
      {(mode === "versus" || mode === "order") && <div className="mode-info">
        <ModeIcon mode={mode} />
        <h3>{mode === "versus" ? t.pairHeading : t.orderHeading}</h3>
        <p>{mode === "versus" ? t.pairHint : t.orderHint}</p>
        {size >= 2 && <strong>{mode === "versus" ? t.pairs(Math.floor(size / 2), size % 2) : t.turns(size)}</strong>}
      </div>}
      {mode === "prizes" && <>
        <p>{t.prizeHint}</p>
        <Stepper id="winners" label={t.winnerCount} value={winners} max={limit} change={value => update({ winners: value })} />
        <Stepper id="reserves" label={t.reserves} value={reserves} min={0} max={limit - (winners || 1)} change={value => update({ reserves: value })} />
        {size > 0 && <small className="summary" aria-live="polite">{t.prizeSummary(winners || 1, reserves || 0)}</small>}
      </>}
      {mode === "tasks" && <>
        <p>{t.taskHint}</p>
        <div>
          <div className="between">
            <label htmlFor="tasks">{t.taskList}</label>
            {!taskText.trim() && <button className="text-btn" onClick={() => update({ taskText: t.taskSample })}><Sparkles />{t.sampleTasks}</button>}
          </div>
          <textarea className="input task-input" id="tasks" rows="4" value={taskText} placeholder={t.taskSample}
            onChange={event => update({ taskText: event.target.value })} />
        </div>
        {error ? <span role="alert" className="error-text">{error}</span>
          : <small className="summary">{t.taskSummary(tasks.length, size)}</small>}
      </>}
      {mode === "seats" && <>
        <Stepper id="columns" label={t.columns} value={columns} max={12} change={value => update({ columns: value })} />
        <div className="seat-preview" aria-hidden="true" style={{ "--columns": columns || 1 }}>
          {Array.from({ length: (columns || 1) * Math.min(rows || 3, 4) }, (_, index) =>
            <span key={index} className={size && index >= size ? "vacant" : ""} />)}
        </div>
        <Option label={t.randomGaps} checked={randomGaps} change={value => update({ randomGaps: value })} />
        {rows > 0 && <small className="summary" aria-live="polite">{t.seatSummary(rows, rows * columns - size)}</small>}
      </>}
      {mode === "numbers" && <>
        <Stepper id="quantity" label={t.quantity} value={quantity} max={numberLimit} change={value => update({ quantity: value })} />
        <Option label={t.unique} checked={unique} change={value => update({ unique: value })} />
        <Option label={t.sorted} checked={sorted} change={value => update({ sorted: value })} />
        {rangeError && <span className="error-text" role="alert">{t[rangeError]}</span>}
      </>}
      <button className="btn primary launch" disabled={Boolean(rangeError)} onClick={generate}><Icon />{t[action]}</button>
    </section>
  );
}

Settings.propTypes = { config: PropTypes.object, update: PropTypes.func, size: PropTypes.number, generate: PropTypes.func, error: PropTypes.string };
