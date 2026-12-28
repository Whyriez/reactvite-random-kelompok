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
  prizes: <>
    <path d="M20 15C-7 8 17-6 20 15c4-21 27-7 0 0Z" fill="none" stroke="#ea487b" strokeWidth="4" strokeLinejoin="round"/>
    <rect x="5" y="15" width="30" height="22" rx="4" fill="#fc6887"/>
    <rect x="5" y="18" width="30" height="6" fill="#de3965"/>
    <rect x="2" y="12" width="36" height="9" rx="3" fill="#ff94ad"/>
    <path d="M17 12h6v25h-6Z" fill="#ffce4c"/>
  </>,
  tasks: <>
    <rect x="5" y="5" width="30" height="33" rx="5" fill="#ff9f26"/>
    <rect x="9" y="9" width="22" height="25" rx="2.5" fill="#fff4dc"/>
    <rect x="13" y="2" width="14" height="10" rx="3" fill="#ffca49"/>
    <path d="m13 18 2 2 3-4m-5 11 2 2 3-4" stroke="#12ae8c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M22 18h5m-5 9h5" stroke="#ee952a" strokeWidth="2.6" strokeLinecap="round"/>
  </>,
  seats: <>
    <path d="M9 27v8m22-8v8" stroke="#285ba5" strokeWidth="4.5" strokeLinecap="round"/>
    <rect x="7" y="3" width="26" height="23" rx="7" fill="#65b8fe"/>
    <rect x="4" y="21" width="32" height="10" rx="4" fill="#3775ea"/>
    <path d="M14 10h12" stroke="#caeeff" strokeWidth="3" strokeLinecap="round"/>
  </>,
  numbers: <>
    <rect x="9" y="2" width="27" height="31" rx="6" transform="rotate(10 22.5 17.5)" fill="#88e8d9"/>
    <g transform="rotate(-9 17 23)">
      <rect x="3" y="7" width="28" height="31" rx="6" fill="#079da7"/>
      <path d="m15 14-3 17m10-17-3 17M9 19h16M8 26h16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
    </g>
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
      {Object.entries(t.modes).map(([key, label], index) =>
        <button key={key} data-mode={key} style={{ "--index": index }} aria-pressed={mode === key} disabled={disabled} onClick={() => choose(key)}>
          <ModeIcon mode={key} /><span>{label}</span>
        </button>)}
    </div>
  );
}

ModePicker.propTypes = { mode: PropTypes.string, choose: PropTypes.func, disabled: PropTypes.bool };
