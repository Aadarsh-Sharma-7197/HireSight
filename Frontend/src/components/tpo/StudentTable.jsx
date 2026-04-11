import { ChevronRight, CheckCircle2, Circle, User } from "lucide-react";
import { clsx } from "clsx";

export default function StudentTable({ students, loading, onSelect }) {
  if (loading) return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => <div key={i} className="h-14 skeleton rounded-lg" />)}
    </div>
  );

  if (!students?.length) return (
    <div className="bg-surface border border-border rounded-xl p-10 text-center">
      <User className="w-10 h-10 text-text-lighter mx-auto mb-3" />
      <p className="text-text-lighter text-sm">No students found matching your filters.</p>
    </div>
  );

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-raised">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-lighter uppercase tracking-wide">Student</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-lighter uppercase tracking-wide">Domain</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-lighter uppercase tracking-wide">Readiness</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-text-lighter uppercase tracking-wide">Career DNA</th>
              <th className="px-5 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students.map((student) => (
              <tr
                key={student._id}
                onClick={() => onSelect(student)}
                className="hover:bg-surface-raised transition-colors duration-150 cursor-pointer group"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-tertiary flex items-center justify-center border border-border shrink-0">
                      <span className="text-xs font-semibold text-text font-display">{student.name?.charAt(0)?.toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-medium text-text">{student.name}</p>
                      <p className="text-xs text-text-lighter">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  {student.primaryDomain ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent-subtle text-accent">
                      {student.primaryDomain}
                    </span>
                  ) : (
                    <span className="text-text-lighter text-xs">Not assessed</span>
                  )}
                </td>
                <td className="px-5 py-4">
                  {student.confidence ? (
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${student.confidence}%` }} />
                      </div>
                      <span className="text-xs font-mono text-text">{student.confidence}%</span>
                    </div>
                  ) : <span className="text-text-lighter text-xs">—</span>}
                </td>
                <td className="px-5 py-4">
                  {student.hasCareerDna ? (
                    <span className="flex items-center gap-1.5 text-success text-xs font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-text-lighter text-xs">
                      <Circle className="w-3.5 h-3.5" /> Pending
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-text-lighter group-hover:text-accent transition-colors duration-150 ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
