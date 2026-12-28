import { NavLink, Link } from "react-router-dom";
import { CircleHelp, History, LayoutGrid, Moon, Sun, UsersRound } from "lucide-react";
import { useText } from "../i18n/language";
import PropTypes from "prop-types";

export default function Navbar({ dark, toggleTheme, guide, language, changeLanguage }) {
  const t = useText();
  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <Link className="brand" to="/" aria-label="AcakTim">
          <img width="37" height="37" src="/acaktim.svg" alt="" />
          <span>Acak<span className="accent">Tim</span></span>
        </Link>
        <nav aria-label={t.navigation}>
          <NavLink to="/" end><LayoutGrid />{t.generator}</NavLink>
          <NavLink to="/admin"><UsersRound />{t.participants}</NavLink>
          <NavLink to="/riwayat"><History />{t.history}</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="help-btn" aria-label={t.guide} title={t.guide} onClick={guide}>
            <CircleHelp /><span>{t.guide}</span>
          </button>
          <div className="language-switch" role="group" aria-label={t.language}>
            {["id", "en"].map(code => {
              const name = code === "id" ? "Bahasa Indonesia" : "English";
              return <button key={code} lang={code} title={name} aria-label={name} aria-pressed={language === code}
                onClick={() => changeLanguage(code)}>{code.toUpperCase()}</button>;
            })}
          </div>
          <button className="icon-btn" aria-label={dark ? t.light : t.dark} onClick={toggleTheme}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </header>
  );
}

Navbar.propTypes = { dark: PropTypes.bool, toggleTheme: PropTypes.func, guide: PropTypes.func, language: PropTypes.string, changeLanguage: PropTypes.func };
