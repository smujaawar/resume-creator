import React, { useRef } from "react";
import ResumePreview from "../components/ResumePreview";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function Review() {
  const exportPDF = async () => {
    const input = document.getElementById("resume-preview");
    if (!input) return alert("Preview not found");
    // scale: helps with clarity
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfHeight = (imgProps.height * pageWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pdfHeight);
    pdf.save("resume.pdf");
  };

  const exportWord = () => {
    const content = document.getElementById("resume-preview");
    if (!content) return alert("Preview not found");
    const header =
      "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' ><head><meta charset='utf-8'><title>Resume</title></head><body>";
    const footer = "</body></html>";
    const html = header + content.innerHTML + footer;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.doc";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={exportPDF}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export PDF
        </button>
        <button
          onClick={exportWord}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Export Word (.doc)
        </button>
      </div>

      <div className="mt-4">
        <ResumePreview />
      </div>
    </div>
  );
}
