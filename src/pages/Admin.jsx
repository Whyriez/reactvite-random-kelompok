import { useText } from "../i18n/language";
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { ArrowRight, FileSpreadsheet, FolderOpen, Pencil, Plus, Save, Search, Trash2, UsersRound } from "lucide-react";
import Dialog, { Confirm } from "../components/Dialog";
import { ImportButton, OpenRoster, SaveRoster } from "../components/RosterTools";
import { parseNames, uid, uniqueNames } from "../utils/helpers";
import { csvText, download } from "../utils/files";

export default function Admin() {
  const t = useText();
  const { members, setMembers, rosters, notify } = useOutletContext();
  const [dialog, setDialog] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");
  const [edit, setEdit] = useState(null);
  const active = members.filter(item => item.status);
  const filtered = members.filter(item => (filter === "all" || item.status === (filter === "active"))
    && item.name.toLowerCase().includes(query.trim().toLowerCase()));
  const duplicates = members.length - uniqueNames(members.map(item => item.name)).length;
  const close = () => setDialog("");
  function resetFilter() { setQuery(""); setFilter("all"); }

  function add(names) {
    setMembers([...members, ...names.map(name => ({ id: uid(), name, status: true }))]);
    resetFilter();
    setText("");
  }

  function update(id, patch) {
    setMembers(members.map(item => item.id === id ? { ...item, ...patch } : item));
  }

  function remove(item) {
    setConfirm({
      title: item ? t.deleteParticipant : t.clearWorking,
      message: item ? t.removeMessage(item.name) : t.clearWorkingMessage(members.length),
      action: t.remove, destructive: true,
      apply: () => { setMembers(item ? members.filter(row => row.id !== item.id) : []); if (!item) resetFilter(); },
    });
  }

  function exportList() {
    const rows = [t.rosterHeaders, ...members.map(item => [item.name, item.status ? t.active : t.inactive])];
    download(new Blob([csvText(rows)], { type: "text/csv;charset=utf-8" }), t.rosterFile);
  }

  return <>
    <div className="page-intro between">
      <div><h1>{t.manage} <span className="accent">{t.participants}</span></h1>
        <p>{t.manageHint}</p></div>
      <Link className="btn primary" to="/">{t.toGenerator} <ArrowRight /></Link>
    </div>
    <div className="admin-grid">
      <div className="stack">
        <section className="panel stack">
          <h2><span className="tile"><Plus /></span>{t.addParticipants}</h2>
          <form className="stack" onSubmit={event => {
            event.preventDefault();
            const names = parseNames(text);
            if (!names.length) return;
            add(names);
            notify(t.added(names.length));
          }}>
            <textarea rows="5" className="input" aria-label={t.newNames} value={text} onChange={event => setText(event.target.value)}
              placeholder={t.namesPlaceholder} />
            <div className="between">
              <ImportButton onImport={add} />
              <button className="btn primary" disabled={!text.trim()}><Plus />{t.add}</button>
            </div>
          </form>
        </section>
        <section className="panel stack">
          <h2><span className="tile"><FolderOpen /></span>{t.myLists} <span className="count">{rosters.length}</span></h2>
          <p>{t.listHint}</p>
          <div className="between">
            <button className="btn" onClick={() => setDialog("open")}><FolderOpen />{t.openList}</button>
            <button className="btn" disabled={!members.length} onClick={() => setDialog("save")}><Save />{t.save}</button>
          </div>
        </section>
      </div>
      <section className="panel stack participants">
        <div className="between">
          <h2><span className="tile"><UsersRound /></span>{t.currentList}</h2>
          <span className="count">{t.activeCount(active.length, members.length)}</span>
        </div>
        <div className="row filters">
          <label className="search"><Search /><input type="search" aria-label={t.searchParticipants} placeholder={t.search} value={query} onChange={event => setQuery(event.target.value)} /></label>
          <select className="input" aria-label={t.status} value={filter} onChange={event => setFilter(event.target.value)}>
            <option value="all">{t.all}</option><option value="active">{t.active}</option><option value="inactive">{t.inactive}</option>
          </select>
        </div>
        {duplicates > 0 && <p className="duplicate">{t.dupHint(duplicates)}</p>}
        <div className="member-list">
          {filtered.map((item, index) => <div className={"member row" + (item.status ? "" : " inactive")} key={item.id} style={{ "--index": Math.min(index, 8) }}>
            <span className="avatar">{item.name[0]?.toUpperCase()}</span>
            <span className="member-name">{item.name}</span>
            <button className="toggle" role="switch" aria-checked={item.status} aria-label={t.attendance + " " + item.name}
              onClick={() => update(item.id, { status: !item.status })} />
            <button className="icon-btn" aria-label={t.edit + " " + item.name} onClick={() => setEdit(item)}><Pencil /></button>
            <button className="icon-btn remove" aria-label={t.remove + " " + item.name} onClick={() => remove(item)}><Trash2 /></button>
          </div>)}
          {!filtered.length && <div className="no-data"><UsersRound /><h3>{members.length ? t.noMatch : t.noParticipants}</h3>
            {members.length ? <button className="text-btn" onClick={resetFilter}>{t.resetSearch}</button> : <p>{t.addHint}</p>}
          </div>}
        </div>
        {members.length > 0 && <div className="row bulk">
          <button className="text-btn" onClick={() => setMembers(members.map(item => ({ ...item, status: active.length !== members.length })))}>
            {active.length === members.length ? t.deactivate : t.activate}</button>
          <button className="btn" onClick={exportList}><FileSpreadsheet />CSV</button>
          <button className="muted-btn remove" onClick={() => remove()}><Trash2 />{t.clearAll}</button>
        </div>}
      </section>
    </div>
    {dialog === "save" && <SaveRoster close={close} />}
    {dialog === "open" && <OpenRoster close={close} loaded={resetFilter} />}
    {confirm && <Confirm {...confirm} close={() => setConfirm(null)} />}
    {edit && <Dialog title={t.editName} close={() => setEdit(null)}>
      <form className="stack" onSubmit={event => {
        event.preventDefault();
        if (!edit.name.trim()) return;
        update(edit.id, { name: edit.name.trim() });
        setEdit(null);
      }}>
        <input className="input" aria-label={t.participantName} value={edit.name} onChange={event => setEdit({ ...edit, name: event.target.value })} />
        <div className="dialog-actions">
          <button className="btn" type="button" onClick={() => setEdit(null)}>{t.cancel}</button>
          <button className="btn primary" disabled={!edit.name.trim()}>{t.save}</button>
        </div>
      </form>
    </Dialog>}
  </>;
}
