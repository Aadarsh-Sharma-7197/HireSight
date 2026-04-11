import { Download, Award, TrendingUp, Building2 } from "lucide-react";
import { clsx } from "clsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Button from "../ui/Button";

function StatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-2.5 bg-surface border border-border rounded-full px-4 py-2">
      <div className={clsx("w-7 h-7 rounded-full flex items-center justify-center", color)}>
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div>
        <p className="text-[10px] text-text-lighter uppercase tracking-wider font-mono">{label}</p>
        <p className="text-sm font-semibold text-text tabular-nums font-mono">{value}</p>
      </div>
    </div>
  );
}

export default function CompanyListHeader({ domain, data, companies }) {
  const tier1 = companies.filter((c) => c.tier === "Tier 1").length;
  const tier2 = companies.filter((c) => c.tier === "Tier 2").length;

  const handleDownload = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const W = doc.internal.pageSize.getWidth();
    const margin = 40;

    // Header
    doc.setFillColor(13, 147, 115);
    doc.rect(0, 0, W, 80, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("HireSight", margin, 34);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("Campus Placement Company Report", margin, 52);
    doc.setFontSize(9);
    doc.text(`Domain: ${domain}  ·  Generated: ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}  ·  Total: ${companies.length} companies`, margin, 68);

    // Market insight
    if (data?.marketInsight) {
      doc.setTextColor(30, 40, 38);
      doc.setFontSize(9);
      doc.setFont("helvetica", "italic");
      const lines = doc.splitTextToSize(data.marketInsight, W - margin * 2);
      doc.text(lines, margin, 105);
    }

    // Table
    const tableTop = data?.marketInsight ? 130 : 105;
    const rows = companies.map((c, i) => [
      i + 1,
      c.name,
      c.type,
      c.tier,
      c.roles?.join(", ") || "—",
      c.avgCtc || "—",
      c.hiringMode || "—",
      c.notes || "—",
    ]);

    autoTable(doc, {
      startY: tableTop,
      head: [["#", "Company", "Type", "Tier", "Roles", "Avg CTC", "Hiring Mode", "Notes"]],
      body: rows,
      margin: { left: margin, right: margin },
      styles: { fontSize: 7.5, cellPadding: 5, lineColor: [229, 231, 235], lineWidth: 0.5 },
      headStyles: { fillColor: [13, 147, 115], textColor: 255, fontStyle: "bold", fontSize: 8 },
      alternateRowStyles: { fillColor: [249, 250, 251] },
      columnStyles: {
        0: { cellWidth: 22, halign: "center" },
        1: { cellWidth: 90, fontStyle: "bold" },
        2: { cellWidth: 55 },
        3: { cellWidth: 40 },
        4: { cellWidth: 120 },
        5: { cellWidth: 50 },
        6: { cellWidth: 65 },
        7: { cellWidth: "auto" },
      },
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let p = 1; p <= pageCount; p++) {
      doc.setPage(p);
      doc.setFontSize(7.5);
      doc.setTextColor(150);
      doc.text(`HireSight — Confidential  ·  Page ${p} of ${pageCount}`, margin, doc.internal.pageSize.getHeight() - 20);
    }

    doc.save(`HireSight_${domain.replace(/[^a-z0-9]/gi, "_")}_Companies.pdf`);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-wrap gap-3">
        <StatPill icon={Building2}  label="Total Companies" value={companies.length}  color="bg-accent-subtle text-accent" />
        <StatPill icon={Award}      label="Tier 1"           value={tier1}             color="bg-success-subtle text-success" />
        <StatPill icon={TrendingUp} label="Tier 2"           value={tier2}             color="bg-warning-subtle text-warning" />
      </div>

      <Button variant="outline" size="sm" icon={Download} onClick={handleDownload}>
        Download PDF
      </Button>
    </div>
  );
}