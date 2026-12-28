import { useText } from "../i18n/language";
import { useEffect, useId, useRef } from "react";
import PropTypes from "prop-types";
import { X } from "lucide-react";

export default function Dialog({ title, close, children, className, descriptionId }) {
  const t = useText();
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog ref={ref} className={className} aria-labelledby={id} aria-describedby={descriptionId} onCancel={close}
      onClick={event => { if (event.target === ref.current) close(); }}>
      <div className="dialog-body">
        <div className="between">
          <h2 id={id}>{title}</h2>
          <button className="icon-btn" aria-label={t.close} onClick={close}><X /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

Dialog.propTypes = {
  title: PropTypes.string.isRequired, close: PropTypes.func.isRequired, children: PropTypes.node, className: PropTypes.string,
  descriptionId: PropTypes.string,
};

export function Confirm({ title, message, action, close, apply, destructive = false }) {
  const t = useText();
  return (
    <Dialog title={title} close={close}>
      <p>{message}</p>
      <div className="dialog-actions">
        <button className="btn" onClick={close}>{t.cancel}</button>
        <button className={destructive ? "btn danger" : "btn primary"} onClick={() => { apply(); close(); }}>{action}</button>
      </div>
    </Dialog>
  );
}

Confirm.propTypes = {
  title: PropTypes.string, message: PropTypes.string, action: PropTypes.string,
  close: PropTypes.func, apply: PropTypes.func, destructive: PropTypes.bool,
};
