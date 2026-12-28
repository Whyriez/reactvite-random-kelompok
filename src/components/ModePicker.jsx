import { useText } from "../i18n/language";
import PropTypes from "prop-types";

const icons = {
  teams: <>
    <g fill="#b193ff"><circle cx="9" cy="13" r="5" /><circle cx="31" cy="13" r="5" />
      <path d="M1 28a8 8 0 0 1 16 0v2H4q-3 0-3-3m22 1a8 8 0 0 1 16 0v-1q0 3-3 3H23" /></g>
    <circle cx="20" cy="11" r="6.7" fill="#7545fc" />
    <path d="M8 31a12 11 0 0 1 24 0q0 4-5 4H13q-5 0-5-4" fill="#6637f4" />
  </>,
  picker: <>
    <path d="m14 37 4-10h4l4 10" fill="#f3923f"/><rect x="9" y="35" width="22" height="4" rx="2" fill="#ffae43"/>
    <circle cx="20" cy="18" r="16" fill="#ff9061"/>
    {["#ff685b","#ffb92c","#3ac6a5","#8366fa","#ff7e9d","#ffc646","#5bd0c6","#9071fb"].map((color, i) =>
      <path key={color} d="M20 18V4a14 14 0 0 1 9.9 4.1Z" transform={"rotate(" + (i * 45 - 22.5) + " 20 18)"} fill={color} />)}
    <circle cx="20" cy="18" r="4.8" fill="white"/><circle cx="20" cy="18" r="2.4" fill="#ffb334"/>
    <path d="M16 1q4-2 8 0l-3 7q-1 2-2 0z" fill="#fc5c3b"/>
  </>,
  versus: [1, -1].map(dir => <g key={dir} transform={dir === 1 ? "" : "translate(40 0) scale(-1 1)"}>
    <path fill="#a3c7ff" d="m3 3 9 2 19 20-6 6L5 12Z" />
    <path fill="#638de4" d="M3 3 28 28l-3 3L5 12Z" />
    <path d="m28 28 7 7" stroke="#794fc7" strokeWidth="5" strokeLinecap="round" />
    <path d="m22 33 11-11" stroke="#ff9e30" strokeWidth="5" strokeLinecap="round" />
    <path d="m22 32 10-10" stroke="#ffcd52" strokeWidth="3" strokeLinecap="round" />
  </g>),
  order: <>
    <path d="m4 6 3-1v6m-3 6q1.5-3.5 4-1c1 2-2 3-4 5h5m-5 6q5-2 4 1l-2 1q5 1 1 4H4" stroke="#079b84" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M16 8h19M16 19h14M16 30h19" stroke="#15b796" strokeWidth="5.2" strokeLinecap="round"/>
  </>,
};

export function ModeIcon({ mode }) {
  return <svg className="mode-icon" viewBox="0 0 40 40" aria-hidden="true">{icons[mode]}</svg>;
}

ModeIcon.propTypes = { mode: PropTypes.string.isRequired };

export default function ModePicker({ mode, choose, disabled }) {
  const t = useText();
  return (
    <div className="modes" role="group" aria-label={t.chooseMode}>
      {Object.entries(t.modes).map(([key, label]) =>
        <button key={key} aria-pressed={mode === key} disabled={disabled} onClick={() => choose(key)}>
          <ModeIcon mode={key} />{label}
        </button>)}
    </div>
  );
}

ModePicker.propTypes = { mode: PropTypes.string, choose: PropTypes.func, disabled: PropTypes.bool };
