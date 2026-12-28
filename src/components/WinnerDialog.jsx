import { useEffect, useId, useRef } from "react";
import PropTypes from "prop-types";
import { Dices } from "lucide-react";
import confetti from "canvas-confetti";
import { useText } from "../i18n/language";
import trophy from "../assets/trophy.svg";
import Dialog from "./Dialog";

export default function WinnerDialog({ name, round, remaining, onSpin, close }) {
  const t = useText();
  const nameId = useId();
  const canvas = useRef(null);
  const done = remaining === 0;

  useEffect(() => {
    // A native modal sits above the page canvas. Keep the celebration behind the name.
    const burst = confetti.create(canvas.current, { resize: true, disableForReducedMotion: true });
    for (const x of [0.08, 0.92]) {
      burst({
        origin: { x, y: 0.62 }, angle: x < 0.5 ? 62 : 118, spread: 70,
        startVelocity: 36, particleCount: 52, ticks: 135,
        colors: ["#8962ff", "#ffbe29", "#35ceb3", "#ff7995"],
      });
    }
    return () => burst.reset();
  }, []);

  return (
    <Dialog className="winner-dialog" title={t.winnerHeading(round)} descriptionId={nameId} close={close}>
      <canvas ref={canvas} aria-hidden="true" />
      <img className="winner-trophy" src={trophy} alt="" width="320" height="158" />
      <p className="winner-name" id={nameId} dir="auto" style={{ "--letters": Array.from(name).length }}>{name}</p>
      <p className="winner-status">{remaining === null ? t.repeatsAllowed : done ? t.everyoneDrawn : t.remaining(remaining)}</p>
      <div className="dialog-actions">
        <button className={done ? "btn primary" : "btn"} onClick={close}>{t.backToWheel}</button>
        {!done && <button className="btn primary" onClick={onSpin}><Dices />{t.spinAgain}</button>}
      </div>
    </Dialog>
  );
}

WinnerDialog.propTypes = {
  name: PropTypes.string.isRequired,
  round: PropTypes.number.isRequired,
  remaining: PropTypes.number,
  onSpin: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
};
