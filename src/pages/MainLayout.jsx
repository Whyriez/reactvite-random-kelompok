import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { LanguageContext, readLanguage, saveLanguage, translations } from "../i18n/language";
import Navbar from "../components/Navbar";
import Dialog from "../components/Dialog";
import { useAnggota } from "../hooks/useAnggota";

function readTheme() {
  try { return localStorage.getItem("acakTim.theme") === "dark"; }
  catch { return false; }
}

export default function MainLayout() {
  const data = useAnggota();
  const [language, setLanguage] = useState(readLanguage);
  const t = translations[language];
  const [dark, setDark] = useState(readTheme);
  const [info, setInfo] = useState(null);
  const [toast, setToast] = useState(null);
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("acakTim.theme", dark ? "dark" : "light"); }
    catch { /* Theme still applies in this tab. */ }
  }, [dark]);

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = (t.titles[pathname] || t.generator) + " • AcakTim";
    document.querySelector('meta[name="description"]').content = t.description;
  }, [language, pathname, t]);

  function changeLanguage(value) {
    setLanguage(value);
    saveLanguage(value);
    setToast(null);
  }

  const guide = () => setInfo("guide");
  return (
    <LanguageContext.Provider value={t}>
      <a className="skip" href="#utama">{t.skip}</a>
      <Navbar language={language} changeLanguage={changeLanguage} dark={dark} toggleTheme={() => setDark(!dark)} guide={guide} />
      <main id="utama" className="wrap">
        {data.storageError && <p className="warning" role="alert">{t.storageError}</p>}
        <Outlet context={{ ...data, notify: (message, error = false) => setToast({ message, error }) }} />
      </main>
      <footer className="wrap between">
        <span>© {new Date().getFullYear()} AcakTim</span>
        <div className="row"><button onClick={guide}>{t.guide}</button>
          <button onClick={() => setInfo("privacy")}>{t.privacy}</button></div>
      </footer>
      {toast && <div className={"toast" + (toast.error ? " error" : "")} role="status">
        {toast.error ? <CircleAlert /> : <CheckCircle2 />}{toast.message}
        <button aria-label={t.dismiss} onClick={() => setToast(null)}><X size={16} /></button>
      </div>}
      {info && <Dialog title={t[info]} close={() => setInfo(null)}>
        <div className="guide">
          {(info === "guide" ? t.guideContent : t.privacyContent).map(([heading, description]) =>
            <section key={heading}><h3>{heading}</h3><p>{description}</p></section>)}
          {info === "privacy" && <section>
            <h3>{t.adsHeading}</h3>
            <p>{t.adsNote}<a className="accent" href={"https://policies.google.com/technologies/partner-sites?hl=" + language}
              target="_blank" rel="noreferrer">{t.google}</a>.</p>
          </section>}
        </div>
      </Dialog>}
    </LanguageContext.Provider>
  );
}
