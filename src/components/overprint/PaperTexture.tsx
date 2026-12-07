/**
 * The press proof surround: four stacked texture layers (grain, fibres, ink
 * mottle, vignette) plus the four crop marks. All fixed and non-interactive.
 */
export default function PaperTexture() {
  return (
    <>
      <div className="tex grain" aria-hidden />
      <div className="tex fibre" aria-hidden />
      <div className="tex mottle" aria-hidden />
      <div className="tex vig" aria-hidden />
      <span className="crop c-tl" aria-hidden />
      <span className="crop c-tr" aria-hidden />
      <span className="crop c-bl" aria-hidden />
      <span className="crop c-br" aria-hidden />
    </>
  );
}
