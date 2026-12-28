import { useText } from "../i18n/language";
import { useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FolderOpen, Trash2, Upload } from "lucide-react";
import PropTypes from "prop-types";
import { readRoster } from "../utils/files";
import { uid } from "../utils/helpers";
import Dialog, { Confirm } from "./Dialog";

export function ImportButton({ onImport, disabled }) {
  const t = useText();
  const input = useRef(null);
  const { notify } = useOutletContext();
  const [loading, setLoading] = useState(false);
  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setLoading(true);
    try {
      const names = await readRoster(file, t);
      if (!names.length) throw new Error(t.emptyFile);
      onImport(names);
      notify(t.imported(names.length));
    } catch (error) {
      notify(error.message, true);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      <input type="file" ref={input} hidden accept=".csv,.txt" onChange={handleFile} aria-label={t.chooseFile} />
      <button type="button" className="btn" disabled={disabled || loading} title={t.importHint}
        onClick={() => input.current.click()}><Upload /> {loading ? t.importBusy : t.importFile}</button>
    </>
  );
}

ImportButton.propTypes = { onImport: PropTypes.func, disabled: PropTypes.bool };

export function SaveRoster({ close }) {
  const t = useText();
  const { members, rosters, setRosters, notify } = useOutletContext();
  const [title, setTitle] = useState("");
  const exists = rosters.some(item => item.title.toLowerCase() === title.trim().toLowerCase());
  function save(event) {
    event.preventDefault();
    if (exists || !title.trim()) return;
    setRosters([{ id: uid(), title: title.trim(), members }, ...rosters]);
    notify(t.saved);
    close();
  }

  return <Dialog title={t.saveList} close={close}>
    <form className="stack" onSubmit={save}>
      <label className="stack">{t.listName}
        <input className="input" value={title} onChange={event => setTitle(event.target.value)} maxLength={60} required placeholder={t.listExample} />
      </label>
      {exists ? <p className="error-text">{t.nameTaken}</p>
        : <p>{t.copyHint(members.length)}</p>}
      <div className="dialog-actions">
        <button className="btn" type="button" onClick={close}>{t.cancel}</button>
        <button className="btn primary" disabled={!title.trim() || exists}>{t.save}</button>
      </div>
    </form>
  </Dialog>;
}
SaveRoster.propTypes = { close: PropTypes.func };

export function OpenRoster({ close, loaded }) {
  const t = useText();
  const { rosters, setRosters, members, setMembers, notify } = useOutletContext();
  const [confirm, setConfirm] = useState(null);
  function open(item) {
    const apply = () => {
      setMembers(item.members);
      loaded?.(item.members);
      notify(t.opened(item.title));
      close();
    };
    if (!members.length) return apply();
    setConfirm({ title: t.openConfirm(item.title), action: t.openList,
      message: t.openMessage, apply });
  }
  function remove(item) {
    setConfirm({ title: t.deleteList, action: t.remove, destructive: true,
      message: t.deleteListMessage(item.title),
      apply: () => setRosters(rosters.filter(row => row.id !== item.id)) });
  }
  return <Dialog title={t.savedLists} close={close}>
    {!rosters.length && <p>{t.noLists}</p>}
    {rosters.map(item => <div className="between saved-row" key={item.id}>
      <button className="row" onClick={() => open(item)}><FolderOpen className="accent" />
        <span>{item.title}<small>{t.count(item.members.length)}</small></span>
      </button>
      <button className="icon-btn remove" aria-label={t.remove + " " + item.title} onClick={() => remove(item)}><Trash2 /></button>
    </div>)}
    {confirm && <Confirm {...confirm} close={() => setConfirm(null)} />}
  </Dialog>;
}
OpenRoster.propTypes = { close: PropTypes.func, loaded: PropTypes.func };
