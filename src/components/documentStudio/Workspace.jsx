import "./Workspace.css";

export default function Workspace({
  left,
  right,
}) {
  return (
    <div className="workspace">
      <aside className="workspace-sidebar">
        {left}
      </aside>

      <section className="workspace-content">
        {right}
      </section>
    </div>
  );
}