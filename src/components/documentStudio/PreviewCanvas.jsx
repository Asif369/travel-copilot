import "./PreviewCanvas.css";

export default function PreviewCanvas({
  toolbar,
  children,
}) {
  return (
    <section className="preview-canvas">

      {toolbar && (
        <div className="canvas-toolbar">
          {toolbar}
        </div>
      )}

      <div className="canvas-area">

        <div className="paper-shadow">

          <div className="a4-paper">
            {children}
          </div>

        </div>

      </div>

    </section>
  );
}