import { ChevronRight, CheckCircle2, Clock, User } from "lucide-react";
import { clsx } from "clsx";

function SkeletonRow() {
  return (
    <tr className="border-b border-border">
      {[1, 2, 3, 4, 5].map((i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 skeleton rounded-[var(--radius-sm)]" style={{ width: `${[60, 80, 50, 40, 20][i - 1]}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function StudentTable({ students, loading, onSelect }) {
  if (loading) return (
    <div className="bg-surface rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-sm)] overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-raised">
            {["Student", "Domain", "Readiness", "Career DNA", ""].map((h) => (
              <th key={h} className="text-left px-5 py-3.5 text-[10px] font-semibold text-text-lighter uppercase tracking-widest">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}</tbody>
      </table>
    </div>
  );

  if (!students?.length) return (
    <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-14 text-center">
      <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-surface-raised border border-border flex items-center justify-center mx-auto mb-3">
        <User className="w-5 h-5 text-text-lighter" />
      </div>
      <p className="text-sm font-semibold text-text mb-1">No students found</p>
      <p className="text-xs text-text-lighter">Try adjusting your search or domain filter.</p>
    </div>
  );

  return (
    <div className="bg-surface rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-sm)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-raised">
              {["Student", "Domain", "Readiness", "Career DNA", ""].map((h, i) => (
                <th
                  key={i}
                  className={clsx(
                    "px-5 py-3.5 text-[10px] font-semibold text-text-lighter uppercase tracking-widest",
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
                className="group hover:bg-surface-raised transition-colors duration-150 cursor-pointer"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-surface-tertiary to-surface-secondary flex items-center justify-center border border-border shrink-0">
                      <span className="text-xs font-bold text-text font-display">{student.name?.charAt(0)?.toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-text text-sm">{student.name}</p>
                      <p className="text-[11px] text-text-lighter">{student.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-3.5">
                  {student.primaryDomain ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/15">
                      {student.primaryDomain}
                    </span>
                  ) : (
                    <span className="text-[11px] text-text-lighter italic">Not assessed</span>
                  )}
                </td>

                <td className="px-5 py-3.5">
                  {student.confidence ? (
                    <div className="flex items-center gap-2.5">
                      <div className="w-24 h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-700"
                          style={{ width: `${student.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono font-semibold text-text tabular-nums">{student.confidence}%</span>
                    </div>
                  ) : (
                    <span className="text-text-lighter text-xs">—</span>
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
                  <div className="w-7 h-7 rounded-[var(--radius-md)] flex items-center justify-center ml-auto bg-surface-raised group-hover:bg-accent-subtle group-hover:text-accent border border-transparent group-hover:border-accent/15 transition-all duration-200">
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