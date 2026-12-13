import css from "./LoadingOverlay.module.css";

export default function LoadingOverlay() {
  return (
    <div className={css.overlay}>
      <div className={css.card} role="status">
        <span className={css.spinner} />
        <p className={css.title}>Loading cars...</p>
        <p className={css.text}>
          Please wait while we fetch the best
          <br />
          cars for you
        </p>
      </div>
    </div>
  );
}
