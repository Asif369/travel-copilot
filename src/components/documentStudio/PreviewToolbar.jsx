import "./PreviewToolbar.css";
import {
  Eye,
  ZoomOut,
  ZoomIn,
  ScanLine,
  FileDown,
  Printer,
  Mail,
} from "lucide-react";

export default function PreviewToolbar() {
  return (
    <div className="preview-toolbar">

      <div className="toolbar-left">

        <div className="toolbar-title">
          <Eye size={18} />
          <span>Live Preview</span>
        </div>

      </div>

      <div className="toolbar-right">

        <button className="toolbar-button">
          <ZoomOut size={16} />
        </button>

        <button className="toolbar-button zoom-level">
          100%
        </button>

        <button className="toolbar-button">
          <ZoomIn size={16} />
        </button>

        <button className="toolbar-button">
          <ScanLine size={16} />
          Fit Width
        </button>

        <div className="toolbar-divider" />

        <button className="toolbar-button">
          <FileDown size={16} />
          PDF
        </button>

        <button className="toolbar-button">
          <Printer size={16} />
          Print
        </button>

        <button className="toolbar-button">
          <Mail size={16} />
          Email
        </button>

      </div>

    </div>
  );
}