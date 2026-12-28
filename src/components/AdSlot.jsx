import { useText } from "../i18n/language";
import { useEffect, useRef, useState } from "react";

const client = import.meta.env.VITE_ADSENSE_CLIENT;
const slot = import.meta.env.VITE_ADSENSE_SLOT;
const banner = import.meta.env.VITE_SPONSOR_IMAGE;
const link = import.meta.env.VITE_SPONSOR_URL;
const sponsor = import.meta.env.VITE_SPONSOR_NAME;
const adsense = /^ca-pub-\d{16}$/.test(client) && /^\d+$/.test(slot);

export default function AdSlot() {
  const t = useText();
  const unit = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!unit.current || unit.current.dataset.requested) return;
    unit.current.dataset.requested = "1";
    let script = document.getElementById("adsense-script");
    if (!script) {
      script = document.createElement("script");
      script.id = "adsense-script";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + client;
      script.onerror = () => {
        script.remove();
        setFailed(true);
      };
      document.head.appendChild(script);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      setFailed(true);
    }
  }, []);

  if (failed) return null;
  if (adsense) return (
    <aside className="ad-slot" aria-label={t.ad}>
      <small>{t.ad}</small>
      <ins ref={unit} className="adsbygoogle" style={{ display: "block" }}
        data-ad-client={client} data-ad-slot={slot} data-ad-format="horizontal" data-full-width-responsive="true" />
    </aside>
  );
  if (banner && sponsor && /^https:\/\//.test(link)) return (
    <aside className="ad-slot" aria-label={t.ad}>
      <small>{t.ad}</small>
      <a href={link} target="_blank" rel="sponsored noopener noreferrer">
        <img src={banner} alt={sponsor} loading="lazy" onError={() => setFailed(true)} />
      </a>
    </aside>
  );
  return null;
}
