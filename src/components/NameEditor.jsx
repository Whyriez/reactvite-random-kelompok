import { useText } from "../i18n/language";
import { useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { FolderOpen, Sparkles, Trash2, UsersRound } from "lucide-react";
import PropTypes from "prop-types";
import { parseNames, replaceActive, sample, uniqueNames } from "../utils/helpers";
import { ImportButton, OpenRoster } from "./RosterTools";
import { Confirm } from "./Dialog";

export default function NameEditor({ disabled, reset, inputRef, error }) {
  const t = useText();
  const { members, setMembers } = useOutletContext();
  const [text, setText] = useState(() => members.filter(item => item.status).map(item => item.name).join("\n"));
  const [openList, setOpenList] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const gutter = useRef(null);
  const names = parseNames(text);
  const unique = uniqueNames(names);
  const inactive = members.length - names.length;
  const lines = Math.max(9, text.split("\n").length);

  function change(value) {
    setText(value);
    setMembers(replaceActive(members, parseNames(value)));
    reset();
  }

  function replace(example) {
    const apply = () => change(example ? sample.join("\n") : "");
    if (!names.length) return apply();
    setConfirm({
      title: example ? t.sampleConfirm : t.clearConfirm,
      message: example ? t.sampleMessage(names.length, sample.length) : t.clearMessage(names.length),
      action: example ? t.sample : t.clear, destructive: !example, apply,
    });
  }

  return (
    <section className="panel editor">
      <div className="between">
        <h2><span className="tile"><UsersRound /></span>{t.listTitle} <span className="count" aria-live="polite"><span key={names.length}>{names.length}</span></span></h2>
        <button className="text-btn" disabled={disabled} onClick={() => replace(true)}><Sparkles />{t.sample}</button>
      </div>
      <div className={"names-box" + (error ? " invalid" : "")}>
        <div className="line-numbers" ref={gutter} aria-hidden="true">
          {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
        </div>
        <textarea ref={inputRef} wrap="off" aria-label={t.namesLabel} value={text} spellCheck="false"
          placeholder={t.namesPlaceholder} disabled={disabled}
          onScroll={event => { gutter.current.scrollTop = event.currentTarget.scrollTop; }}
          onChange={event => change(event.target.value.replace(/\t/g, "\n"))} />
      </div>
      {error && <span role="alert" className="error-text">{error}</span>}
      {unique.length < names.length && <div className="between duplicate">
        <span>{t.duplicates(names.length - unique.length)}</span>
        <button disabled={disabled} onClick={() => change(unique.join("\n"))}>{t.removeDuplicates}</button>
      </div>}
      {inactive > 0 && <Link className="subtle-link" to="/admin">{t.inactiveLink(inactive)}</Link>}
      <div className="editor-actions row">
        <ImportButton disabled={disabled} onImport={list => change([...names, ...list].join("\n"))} />
        <button className="btn" disabled={disabled} onClick={() => setOpenList(true)}><FolderOpen />{t.myLists}</button>
        <button className="muted-btn remove" disabled={disabled || !text} onClick={() => replace(false)} aria-label={t.clearActive}><Trash2 /><span>{t.clear}</span></button>
      </div>
      {openList && <OpenRoster close={() => setOpenList(false)} loaded={list => {
        setText(list.filter(item => item.status).map(item => item.name).join("\n"));
        reset();
      }} />}
      {confirm && <Confirm {...confirm} close={() => setConfirm(null)} />}
    </section>
  );
}
NameEditor.propTypes = { disabled: PropTypes.bool, reset: PropTypes.func, inputRef: PropTypes.object, error: PropTypes.string };
