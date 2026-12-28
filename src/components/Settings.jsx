import { useText } from "../i18n/language";
import PropTypes from "prop-types";
import { Crown, Grid2X2, ListOrdered, Minus, Plus, Shuffle, SlidersHorizontal, Swords, UsersRound } from "lucide-react";
import { groupCount } from "../utils/helpers";
import { ModeIcon } from "./ModePicker";

export default function Settings({ config, setConfig, size, generate }) {
  const t = useText();
  const { mode, amount, basis, leaders } = config;
  const count = groupCount(size, basis, amount);
  const byGroup = basis === "groups";
  const limit = size || 999;
  const update = patch => setConfig({ ...config, ...patch });
  const setAmount = value => update({ amount: value === "" ? "" : Math.max(1, Math.min(limit, Math.floor(+value))) });
  const smallest = Math.floor(size / count);
  const largest = Math.ceil(size / count);
  return (
    <section className="panel settings">
      <h2><span className="tile"><SlidersHorizontal /></span>{t.settings}</h2>
      {mode === "teams" ? <>
        <div>
          <div className="label">{t.splitBy}</div>
          <div className="segmented" role="group" aria-label={t.splitBy}>
            <button aria-pressed={byGroup} onClick={() => update({ basis: "groups" })}><Grid2X2 />{t.groupCount}</button>
            <button aria-pressed={!byGroup} onClick={() => update({ basis: "size" })}><UsersRound />{t.groupSize}</button>
          </div>
        </div>
        <div className="between">
          <label htmlFor="amount">{byGroup ? t.groupCount : t.maxSize}</label>
          <div className="stepper">
            <button aria-label={t.minus} disabled={amount <= 1} onClick={() => setAmount(amount - 1)}><Minus /></button>
            <input id="amount" type="number" inputMode="numeric" min="1" max={limit} value={amount}
              onChange={event => setAmount(event.target.value)}
              onBlur={() => { if (!amount || amount > limit) setAmount(amount || 1); }} />
            <button aria-label={t.plus} disabled={amount >= limit} onClick={() => setAmount(Number(amount) + 1)}><Plus /></button>
          </div>
        </div>
        <div className="between option">
          <span className="row"><Crown />{t.selectLeaders}</span>
          <button className="toggle" role="switch" aria-checked={leaders} aria-label={t.selectLeaders} onClick={() => update({ leaders: !leaders })} />
        </div>
        {count > 0 && <small className="summary" aria-live="polite">{t.summary(count, smallest, largest)}</small>}
      </> : <div className="mode-info">
        <ModeIcon mode={mode} />
        <h3>{mode === "versus" ? t.pairHeading : t.orderHeading}</h3>
        <p>{mode === "versus" ? t.pairHint : t.orderHint}</p>
        {size >= 2 && <strong>{mode === "versus" ? t.pairs(Math.floor(size / 2), size % 2) : t.turns(size)}</strong>}
      </div>}
      <button className="btn primary launch" onClick={generate}>
        {mode === "teams" ? <><Shuffle />{t.makeTeams}</> : mode === "versus" ? <><Swords />{t.makePairs}</> : <><ListOrdered />{t.shuffle}</>}
      </button>
    </section>
  );
}

Settings.propTypes = { config: PropTypes.object, setConfig: PropTypes.func, size: PropTypes.number, generate: PropTypes.func };
