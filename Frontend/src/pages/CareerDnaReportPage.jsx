import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { ArrowLeft, Download, RefreshCw, Target } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Button from "../components/ui/Button";
import ReportSection from "../components/careerDna/ReportSection";

/* Skeleton shimmer block */
function Skeleton({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-8 w-40 mb-10" />
        <Skeleton className="h-64 rounded-2xl mb-8" />
        <div className="space-y-6">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function CareerDnaReportPage() {
  const { api } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const downloadPdf = () => {
    if (!report) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Utility: Convert Hex to RGB
    const hex2rgb = (hex) => {
      const match = hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => r + r + g + g + b + b).match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
      return match ? [parseInt(match[1], 16), parseInt(match[2], 16), parseInt(match[3], 16)] : [0, 0, 0];
    };

    // Color Palette
    const colors = {
      primary: [15, 23, 42],       // Slate 900
      accent: [37, 99, 235],       // Blue 600
      secondary: [71, 85, 105],    // Slate 600
      lightGray: [241, 245, 249],  // Slate 100
      border: [226, 232, 240],     // Slate 200
      white: [255, 255, 255]
    };

    // 1. Cover / Header Banner
    doc.setFillColor(...colors.primary);
    doc.rect(0, 0, pageWidth, 55, "F");
    doc.setFillColor(...colors.accent);
    doc.rect(0, 52, pageWidth, 3, "F"); // Accent line under header

    // Watermark / Brand Logo Text
    doc.setTextColor(...colors.white);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text("HireSight", 20, 25);
    
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text("AI-POWERED CAREER DNA REPORT", 20, 35);
    
    // Date & Confidence badge
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, 20, 43);

    let currentY = 65;

    // Helper: Add Page Check
    const checkAddPage = (needed) => {
      if (currentY + needed > pageHeight - 20) {
        doc.addPage();
        currentY = 20;
        
        // Mini Header on new pages
        doc.setFillColor(...colors.primary);
        doc.rect(0, 0, pageWidth, 15, "F");
        doc.setFillColor(...colors.accent);
        doc.rect(0, 15, pageWidth, 1, "F");
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont("helvetica", "bold");
        doc.text("HireSight | Career DNA Report", 20, 10);
        currentY += 10;
      }
    };

    const drawSectionTitle = (title, iconText = "") => {
      checkAddPage(25);
      doc.setFillColor(...colors.lightGray);
      doc.roundedRect(15, currentY - 6, pageWidth - 30, 12, 2, 2, "F");
      
      // Vertical left accent line
      doc.setFillColor(...colors.accent);
      doc.rect(15, currentY - 6, 3, 12, "F");
      
      doc.setTextColor(...colors.primary); 
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(`${title}`.trim(), 24, currentY + 2);
      currentY += 15;
    };

    const drawCardParagraph = (title, textStr) => {
      if (!textStr) return;
      checkAddPage(30);
      
      if (title) {
        doc.setTextColor(...colors.accent);
        doc.setFontSize(11);
        doc.setFont("helvetica", "bold");
        doc.text(title.toUpperCase(), 20, currentY);
        currentY += 6;
      }
      
      doc.setTextColor(...colors.secondary);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      
      const textLines = doc.splitTextToSize(textStr, pageWidth - 40);
      checkAddPage(textLines.length * 5 + 5);
      doc.text(textLines, 20, currentY);
      currentY += textLines.length * 5 + 8;
    };

    const drawGridColumns = (items, prefix = "•", twoColumns = false) => {
      if (!items || items.length === 0) return;
      
      if (twoColumns) {
        // Calculate needed vertical space (7 units per row + 10 padding) and check for page break BEFORE drawing
        const neededSpace = Math.ceil(items.length / 2) * 7 + 10;
        checkAddPage(neededSpace);

        // Reset font formatting in case checkAddPage triggered a new page and altered the styling
        doc.setTextColor(...colors.secondary);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");

        let xOffset = 20;
        let yOffset = currentY;
        let maxY = currentY;
        
        items.forEach((item, i) => {
          if (i !== 0 && i % 2 === 0) {
            yOffset += 7;
            xOffset = 20;
          } else if (i !== 0) {
            xOffset = pageWidth / 2 + 5;
          }
          
          doc.setFillColor(...colors.accent);
          doc.circle(xOffset + 2, yOffset - 1, 1.5, "F");
          doc.text(item, xOffset + 6, yOffset);
          
          maxY = Math.max(maxY, yOffset);
        });
        currentY = maxY + 12;
      } else {
        items.forEach((item) => {
          const textLines = doc.splitTextToSize(item, pageWidth - 45);
          checkAddPage(textLines.length * 5 + 2);
          
          doc.setFillColor(...colors.accent);
          doc.circle(22, currentY - 1, 1.5, "F");
          
          doc.text(textLines, 27, currentY);
          currentY += textLines.length * 5 + 3;
        });
        currentY += 6;
      }
    };

    // --- PAGE 1: EXECUTIVE SUMMARY ---
    drawSectionTitle("EXECUTIVE ALIGNMENT");
    const primaryStr = report.domainFit?.primaryDomain || "N/A";
    const confidenceScore = report.domainFit?.confidence || 0;
    const secondaryStr = report.domainFit?.secondaryDomains?.join(", ") || "None";
    
    // Calculate box height dynamically based on wrapped text
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    const secTextLines = doc.splitTextToSize(`Secondary Matches: ${secondaryStr}`, pageWidth - 50);
    const boxHeight = 28 + (secTextLines.length * 5); // Add spacing for multiple lines
    
    // Domain Box
    doc.setDrawColor(...colors.border);
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(20, currentY, pageWidth - 40, boxHeight, 3, 3, "FD");
    
    doc.setTextColor(...colors.primary);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text(primaryStr, 25, currentY + 10);
    
    // Confidence bar
    doc.setFontSize(9);
    doc.setTextColor(...colors.secondary);
    // Align "Match Confidence" text and bar further left from the right border
    doc.text("Match Confidence", pageWidth - 85, currentY + 8);
    doc.setFillColor(...colors.border);
    // Thinner progress bar base height
    doc.roundedRect(pageWidth - 85, currentY + 11, 45, 4, 2, 2, "F");
    doc.setFillColor(...colors.accent);
    // Thinner progress bar fill height
    doc.roundedRect(pageWidth - 85, currentY + 11, 45 * (confidenceScore / 100), 4, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...colors.primary);
    // Adjust y-position slightly for the thinner bar alignment
    doc.text(`${confidenceScore}%`, pageWidth - 37, currentY + 14);

    doc.setTextColor(...colors.secondary);
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text(secTextLines, 25, currentY + 26);
    currentY += boxHeight + 10;

    drawCardParagraph("Why This Domain Fits You", report.reasoning || "Pending analysis");

    // --- PSYCHOMETRIC & CULTURE ---
    drawSectionTitle("PSYCHOMETRIC PROFILE");
    drawCardParagraph("Thinking Style", report.thinkingStyle || "Pending analysis");
    drawCardParagraph("Ideal Culture Fit", report.cultureFit || "Pending analysis");

    // --- COMPETENCY & OUTLOOK ---
    drawSectionTitle("COMPETENCY & OUTLOOK");
    drawCardParagraph("Core Strengths", null);
    drawGridColumns(report.strengths, "•", true);
    
    drawCardParagraph("Recommended Target Roles", null);
    drawGridColumns(report.potentialRoles, "•", true);
    
    drawCardParagraph("Market Outlook", report.marketOutlook || "Pending analysis");

    // --- STRATEGIC ROADMAP TABLE ---
    checkAddPage(40);
    drawSectionTitle("STRATEGIC ACTION PLAN");
    currentY += 4;

    autoTable(doc, {
      startY: currentY,
      head: [["Timeline", "Focus Area", "Action Plan"]],
      body: (report.roadmap || []).map((step, idx) => [
        (step.timeframe || `Phase ${idx + 1}`).toUpperCase(),
        step.title,
        step.description,
      ]),
      styles: { 
        fontSize: 10, 
        cellPadding: 7,
        font: "helvetica",
        textColor: colors.secondary,
        lineColor: colors.border,
        lineWidth: 0.1
      },
      headStyles: {
        fillStyle: "f",
        fillColor: colors.primary, 
        textColor: colors.white,
        fontStyle: "bold",
        halign: "left"
      },
      alternateRowStyles: {
        fillColor: colors.lightGray
      },
      columnStyles: {
        0: { cellWidth: 35, fontStyle: "bold", textColor: colors.accent },
        1: { cellWidth: 50, fontStyle: "bold", textColor: colors.primary }, 
        2: { cellWidth: 'auto' }
      },
      margin: { left: 20, right: 20 },
    });

    currentY = doc.lastAutoTable.finalY + 15;
    
    // Page Numbers & Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text(
            `www.hiresight.com | Page ${i} of ${pageCount}`,
            pageWidth / 2,
            pageHeight - 10,
            { align: "center" }
        );
    }

    doc.save(`Career_DNA_Report_${new Date().toISOString().split("T")[0]}.pdf`);
  };

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await api.get("/career-dna/report");
        setReport(data.report);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load report.");
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [api]);

  if (loading) return <LoadingSkeleton />;

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-error-subtle flex items-center justify-center">
            <span className="text-2xl" role="img" aria-label="Error">
              ⚠️
            </span>
          </div>
          <p className="text-error font-semibold mb-2 font-display">
            Something went wrong
          </p>
          <p className="text-sm text-text-light mb-6">{error}</p>
          <Link to="/dashboard/career-dna/questions">
            <Button icon={RefreshCw}>Generate New Report</Button>
          </Link>
        </div>
      </div>
    );

  if (!report) return null;

  return (
    <div className="min-h-screen bg-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <div className="mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" icon={ArrowLeft} size="sm">
              Back to Dashboard
            </Button>
          </Link>
        </div>

        {/* Dossier Header */}
        <div className="border-b-2 border-text pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-text-lighter tracking-widest text-xs uppercase mb-2">
              Automated Analysis Dossier
            </p>
            <h1 className="text-4xl font-bold font-display tracking-tighter text-text mb-4">
              Career DNA Report
            </h1>
            <div className="flex gap-4 items-center">
              <Button variant="primary" icon={Download} onClick={downloadPdf}>
                Download PDF
              </Button>
              <Link to="/dashboard/career-dna/questions">
                <Button variant="outline" icon={RefreshCw}>
                  Retake Assessment
                </Button>
              </Link>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-text-lighter mb-1">
              Confidence Interval
            </p>
            <p className="text-2xl font-bold font-mono text-accent">
              {report.domainFit?.confidence || 0}% match
            </p>
          </div>
        </div>

        {/* Executive Summary / Domain Match */}
        <div className="bg-surface-secondary border border-border p-6 sm:p-8 mb-10">
          <p
            className="label-caps text-text-lighter mb-2"
            style={{ fontSize: "0.7rem" }}
          >
            Primary Mathematical Alignment
          </p>
          <p className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-text mb-4">
            {report.domainFit?.primaryDomain || "System Architect"}
          </p>

          {report.domainFit?.secondaryDomains?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-text-light py-1 mr-2 font-mono">
                Secondary:
              </span>
              {report.domainFit.secondaryDomains.map((d, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-surface border border-border-strong text-xs font-semibold font-mono text-text-light"
                >
                  {d}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Report sections */}
        <div className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="🧠"
              title="Thinking Style"
              accentColor="purple"
            >
              <p>{report.thinkingStyle || "Analysis pending..."}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="⚡"
              title="Key Strengths"
              accentColor="emerald"
            >
              {report.strengths?.length > 0 ? (
                <ul className="list-disc pl-5 mt-2 space-y-1 text-text marker:text-emerald-500">
                  {report.strengths.map((s, i) => (
                    <li key={i} className="pl-1">
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="🎯"
              title="Why This Domain Fits You"
              accentColor="blue"
            >
              <p>{report.reasoning || "Analysis pending..."}</p>
            </ReportSection>
          </motion.div>

          {/* New Sections for Professional Detailed Report */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="🏢"
              title="Ideal Culture Fit"
              accentColor="indigo"
            >
              <p>{report.cultureFit || "Analysis pending..."}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="◇" title="Potential Roles" accentColor="teal">
              {report.potentialRoles?.length > 0 ? (
                <div className="flex gap-2 flex-wrap mt-2">
                  {report.potentialRoles.map((role, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-surface-secondary border border-border text-sm font-medium text-text"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="📈"
              title="Market Outlook"
              accentColor="orange"
            >
              <p>{report.marketOutlook || "Analysis pending..."}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection
              icon="🗺️"
              title="Your Starting Roadmap"
              accentColor="amber"
            >
              {report.roadmap?.length > 0 ? (
                <div className="space-y-4">
                  {report.roadmap.map((step, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row gap-3.5 items-start"
                    >
                      <div className="shrink-0 pt-1">
                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-accent-subtle text-[10px] font-bold text-accent font-mono uppercase tracking-wider">
                          {step.timeframe || `Phase ${i + 1}`}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text font-display mb-1">
                          {step.title}
                        </p>
                        <p className="text-sm text-text-light leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mt-10 justify-center">
          <Button variant="outline" icon={Download} onClick={downloadPdf}>
            Download PDF
          </Button>
          <Link to="/dashboard/career-dna/questions">
            <Button variant="outline" icon={RefreshCw}>
              Generate New Report
            </Button>
          </Link>
          <Link to="/dashboard/skill-verification">
            <Button iconRight={Target}>Start Skill Verification</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
