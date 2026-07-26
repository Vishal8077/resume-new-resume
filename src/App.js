import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ResumePDF from "./ResumePDF";
import "./App.css";

function App() {
  const ref = useRef();
  const [exporting, setExporting] = useState(false);
  const [resumeName, setResumeName] = useState("Shivani_Singh");

  const download = async () => {
    setExporting(true);
    await new Promise((r) => setTimeout(r, 100));

    const canvas = await html2canvas(ref.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const img = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(img, "PNG", 0, 0, 210, 297);
    pdf.save(`${resumeName.trim().replace(/\s+/g, "_")}-Resume.pdf`);

    setExporting(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#e5e7eb", padding: "32px 20px", fontFamily: "Inter, sans-serif" }}>
      {/* Toolbar */}
      <div style={{ maxWidth: "794px", margin: "0 auto 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px", color: "#111827" }}>📄 {resumeName} – Resume</h2>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#6b7280" }}>
            ✏️ Click any text to edit &nbsp;|&nbsp; + Add to add rows &nbsp;|&nbsp; × to remove
          </p>
        </div>
        <button
          onClick={download}
          disabled={exporting}
          style={{ padding: "10px 22px", background: "#2F4858", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600, boxShadow: "0 2px 8px rgba(0,0,0,0.2)", opacity: exporting ? 0.6 : 1 }}
        >
          {exporting ? "Generating…" : "⬇ Download PDF"}
        </button>
      </div>

      {/* Resume */}
      <div
        className={exporting ? "exporting" : ""}
        style={{ maxWidth: "794px", margin: "0 auto", boxShadow: "0 8px 32px rgba(0,0,0,0.18)", borderRadius: "4px", overflow: "hidden" }}
      >
        <div ref={ref}>
          <ResumePDF onNameChange={setResumeName} />
        </div>
      </div>
    </div>
  );
}

export default App;
