import { useText } from "../i18n/language";
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { ChevronDown, History as Clock, Trash2 } from "lucide-react";
import { dateLabel } from "../utils/helpers";
import { ModeIcon } from "../components/ModePicker";
import Results from "../components/Results";
import { Confirm } from "../components/Dialog";

export default function History() {
  const t = useText();
  const { history, setHistory } = useOutletContext();
  const [opened, setOpened] = useState(null);
  const [confirm, setConfirm] = useState(null);
  function remove(item) {
    setConfirm({ title: item ? t.deleteResult : t.clearHistoryConfirm,
      message: item ? t.deleteResultMessage : t.clearHistoryMessage,
      action: t.remove, destructive: true,
      apply: () => setHistory(item ? history.filter(entry => entry.id !== item.id) : []),
    });
  }
  return <>
    <div className="page-intro between">
      <div><h1>{t.historyHeading[0]} <span className="accent">{t.historyHeading[1]}</span></h1>
        <p>{t.historyHint}</p></div>
      {!!history.length && <button className="btn remove" onClick={() => remove()}><Trash2 />{t.clearHistory}</button>}
    </div>
    <div className="stack history-list">
      {history.length === 0 && <div className="panel no-data"><Clock /><h2>{t.emptyHistory}</h2>
        <p>{t.historyHelp}</p>
        <Link to="/" className="btn primary">{t.openGenerator}</Link>
      </div>}
      {history.map(item => {
        const visible = opened === item.id;
        const total = item.groups.reduce((n, group) => n + group.length, 0);
        return <article className={"panel history-item" + (visible ? " expanded" : "")} key={item.id}>
          <div className="row">
            <button className="history-row row" aria-expanded={visible} onClick={() => setOpened(visible ? null : item.id)}>
              <ModeIcon mode={item.mode} />
              <span>{t.modes[item.mode]}<small>{dateLabel(item.date, t)}</small></span>
              <small>{item.mode === "picker" ? t.selected(total) : t.count(total)}</small><ChevronDown />
            </button>
            <button className="icon-btn remove" aria-label={t.deleteEntry(t.modes[item.mode])} onClick={() => remove(item)}><Trash2 /></button>
          </div>
          {visible && <Results result={item} />}
        </article>;
      })}
    </div>
    {confirm && <Confirm {...confirm} close={() => setConfirm(null)} />}
  </>;
}
