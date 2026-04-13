import { Download, Award, TrendingUp, Building2, Star } from "lucide-react";
import { clsx } from "clsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Button from "../ui/Button";

function StatPill({ icon: Icon, label, value, iconClass, bgClass }) {
  return (
    <div className="flex items-center gap-2.5 bg-surface border border-border rounded-full px-4 py-2 shadow-[var(--shadow-xs)]">
      <div className={clsx("w-7 h-7 rounded-full flex items-center justify-center shrink-0", bgClass)}>
        <Icon className={clsx("w-3.5 h-3.5", iconClass)} />
      </div>
      <div>
        <p className="text-[9px] font-bold text-text-lighter uppercase tracking-widest font-mono leading-none mb-0.5">{label}</p>
        <p className="text-sm font-bold text-text tabular-nums font-mono leading-none">{value}</p>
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
    const H = doc.internal.pageSize.getHeight();
    const margin = 40;

    // Green header band
    doc.setFillColor(13, 147, 115);
    doc.rect(0, 0, W, 76, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("HireSight", margin, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Campus Placement Company Report — BridgeAI", margin, 48);
    doc.setFontSize(8.5);
    doc.text(
      `Domain: ${domain}  ·  ${companies.length} companies  ·  Generated: ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}`,
      margin, 64
    );

    // Market insight
    let y = 96;
    if (data?.marketInsight) {
      doc.setTextColor(20, 40, 39);
      doc.setFontSize(8.5);
      doc.setFont("helvetica", "italic");
      const lines = doc.splitTextToSize(data.marketInsight, W - margin * 2);
      doc.text(lines, margin, y);
      y += lines.length * 12 + 10;
    }

    // Separator
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.5);
    doc.line(margin, y, W - margin, y);
    y += 10;

    // Table
    const rows = companies.map((c, i) => [
      i + 1,
      c.name,
      c.type || "—",
      c.tier || "—",
      c.roles?.join(", ") || "—",
      c.avgCtc || "—",
      c.hiringMode || "—",
      c.notes || "—",
    ]);

    autoTable(doc, {
      startY: y,
      head: [["#", "Company", "Type", "Tier", "Roles", "Avg CTC", "Hiring Mode", "Notes"]],
      body: rows,
      margin: { left: margin, right: margin },
      styles: { fontSize: 7.5, cellPadding: 4.5, lineColor: [229, 231, 235], lineWidth: 0.4 },
      headStyles: { fillColor: [13, 147, 115], textColor: 255, fontStyle: "bold", fontSize: 7.5, cellPadding: 5 },
      alternateRowStyles: { fillColor: [249, 250, 251] },
      columnStyles: {
        0: { cellWidth: 20, halign: "center", fontStyle: "bold" },
        1: { cellWidth: 88, fontStyle: "bold" },
        2: { cellWidth: 52 },
        3: { cellWidth: 38 },
        4: { cellWidth: 118 },
        5: { cellWidth: 48 },
        6: { cellWidth: 62 },
        7: { cellWidth: "auto" },
      },
    });

    // Footer on all pages
    const pageCount = doc.internal.getNumberOfPages();
    for (let p = 1; p <= pageCount; p++) {
      doc.setPage(p);
      doc.setFontSize(7);
      doc.setTextColor(160);
      doc.setFont("helvetica", "normal");
      doc.text(
        `HireSight — Confidential  ·  Page ${p} of ${pageCount}`,
        margin, H - 18
      );
    }

    doc.save(`HireSight_${domain.replace(/[^a-z0-9]/gi, "_")}_Companies.pdf`);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2.5">
        <StatPill icon={Building2} label="Total"   value={companies.length} iconClass="text-accent"   bgClass="bg-accent-subtle"    />
        <StatPill icon={Award}     label="Tier 1"  value={tier1}            iconClass="text-success"  bgClass="bg-success-subtle"   />
        <StatPill icon={TrendingUp}label="Tier 2"  value={tier2}            iconClass="text-warning"  bgClass="bg-warning-subtle"   />
      </div>

      <Button variant="outline" size="sm" icon={Download} onClick={handleDownload}>
        Download PDF
      </Button>
    </div>
  );
}