import { ChevronRight, CheckCircle2, Clock, User } from "lucide-react";
import { clsx } from "clsx";

function SkeletonRow() {
  return (
    <tr className="border-b border-border">
      {[1, 2, 3, 4, 5].map((i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 bg-surface-muted animate-pulse rounded-md" style={{ width: `${[60, 80, 50, 40, 20][i - 1]}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function StudentTable({ students, loading, onSelect }) {
  if (loading) return (
    <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-muted/30">
            {["Student", "Domain", "Readiness", "Career DNA", ""].map((h) => (
              <th key={h} className="text-left px-5 py-3.5 text-[10px] font-semibold text-text-muted uppercase tracking-widest">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}</tbody>
      </table>
    </div>
  );

  if (!students?.length) return (
    <div className="bg-surface border border-border rounded-xl p-14 text-center">
      <div className="w-12 h-12 rounded-xl bg-surface-muted border border-border flex items-center justify-center mx-auto mb-3">
        <User className="w-5 h-5 text-text-muted" />
      </div>
      <p className="text-sm font-semibold text-text mb-1">No students found</p>
      <p className="text-xs text-text-muted">Try adjusting your search or domain filter.</p>
    </div>
  );

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-muted/30">
              {["Student", "Domain", "Readiness", "Career DNA", ""].map((h, i) => (
                <th
                  key={i}
                  className={clsx(
                    "px-5 py-3.5 text-[10px] font-semibold text-text-muted uppercase tracking-widest",
                    i < 4 ? "text-left" : ""
                  )}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students.map((student) => (
              <tr
                key={student._id}
                onClick={() => onSelect(student)}
                className="group hover:bg-surface-muted/50 transition-colors duration-150 cursor-pointer"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center border border-border shrink-0 text-brand">
                      <span className="text-xs font-bold font-heading">{student.name?.charAt(0)?.toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-text text-sm">{student.name}</p>
                      <p className="text-[11px] text-text-muted">{student.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-3.5">
                  {student.primaryDomain ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-subtle text-brand border border-brand/15">
                      {student.primaryDomain}
                    </span>
                  ) : (
                    <span className="text-[11px] text-text-muted italic">Not assessed</span>
                  )}
                </td>

                <td className="px-5 py-3.5">
                  {student.confidence ? (
                    <div className="flex items-center gap-2.5">
                      <div className="w-24 h-1.5 bg-surface-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand transition-all duration-700"
                          style={{ width: `${student.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono font-semibold text-text tabular-nums">{student.confidence}%</span>
                    </div>
                  ) : (
                    <span className="text-text-muted text-xs">—</span>
                  )}
                </td>

                <td className="px-5 py-3.5">
                  {student.hasCareerDna ? (
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                      <span className="text-xs font-medium text-success">Completed</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-text-lighter shrink-0" />
                      <span className="text-xs text-text-lighter">Pending</span>
                    </div>
                  )}
                </td>

                <td className="px-5 py-3.5 text-right">
                  <div className="w-7 h-7 rounded-md flex items-center justify-center ml-auto bg-surface-muted group-hover:bg-brand-subtle group-hover:text-brand border border-transparent group-hover:border-brand/15 transition-all duration-200">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}