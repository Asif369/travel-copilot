import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import Workspace from "../components/documentStudio/Workspace";
import EditorPanel from "../components/documentStudio/EditorPanel";
import PreviewCanvas from "../components/documentStudio/PreviewCanvas";
import PreviewToolbar from "../components/documentStudio/PreviewToolbar";

import QuotationPreview from "../components/quotation/QuotationPreview";

import sampleDocument from "../data/document/sampleDocument";

import "./TravelDocumentStudio.css";

export default function TravelDocumentStudio() {
  const [document, setDocument] = useState(sampleDocument);

  return (
    <PageLayout
      title="Travel Document Studio"
      subtitle="Create professional quotations, itineraries and travel documents."
    >
      <PageToolbar
        title="Travel Document Studio"
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Travel Document Studio" },
        ]}
      />

      <Workspace
        left={
          <EditorPanel
            document={document}
            setDocument={setDocument}
          />
        }
        right={
          <div className="preview-area">
            <PreviewToolbar />

            <PreviewCanvas>
              <QuotationPreview
                document={document}
              />
            </PreviewCanvas>
          </div>
        }
      />
    </PageLayout>
  );
}