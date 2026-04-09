// src/components/curriculum/CurriculumSelectForm.jsx
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, GitBranch, Calendar, Sparkles, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import { clsx } from 'clsx';

function SelectField({ label, icon: Icon, value, onChange, options, placeholder, disabled }) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-sm font-semibold text-text">
        <Icon className="w-3.5 h-3.5 text-primary" />
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={clsx(
            'w-full appearance-none bg-surface border rounded-lg px-3.5 py-2.5 pr-10 text-sm',
            'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
            'transition-all duration-200',
            disabled
              ? 'opacity-50 cursor-not-allowed border-border text-text-lighter'
              : 'border-border text-text cursor-pointer hover:border-primary/50',
            !value && 'text-text-lighter'
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter pointer-events-none" />
      </div>
    </div>
  );
}

export default function CurriculumSelectForm({ options, onSubmit, generating, existingInsight }) {
  const [universityCode, setUniversityCode] = useState(existingInsight?.universityCode || '');
  const [course, setCourse] = useState(existingInsight?.course || '');
  const [branch, setBranch] = useState(existingInsight?.branch || '');
  const [year, setYear] = useState(existingInsight?.year?.toString() || '');

  // Derived options based on selections
  const universityOptions = useMemo(() =>
    options.map((u) => ({ value: u.code, label: u.label })),
    [options]
  );

  const selectedUniversity = useMemo(() =>
    options.find((u) => u.code === universityCode),
    [options, universityCode]
  );

  const courseOptions = useMemo(() => {
    if (!selectedUniversity) return [];
    return selectedUniversity.courses.map((c) => ({ value: c.name, label: c.name }));
  }, [selectedUniversity]);

  const selectedCourse = useMemo(() =>
    selectedUniversity?.courses.find((c) => c.name === course),
    [selectedUniversity, course]
  );

  const branchOptions = useMemo(() => {
    if (!selectedCourse) return [];
    return selectedCourse.branches.map((b) => ({ value: b.name, label: b.name }));
  }, [selectedCourse]);

  const selectedBranch = useMemo(() =>
    selectedCourse?.branches.find((b) => b.name === branch),
    [selectedCourse, branch]
  );

  const yearOptions = useMemo(() => {
    if (!selectedBranch) return [];
    return selectedBranch.years.map((y) => ({
      value: y.toString(),
      label: `Year ${y}`,
    }));
  }, [selectedBranch]);

  const handleUniversityChange = (val) => {
    setUniversityCode(val);
    setCourse('');
    setBranch('');
    setYear('');
  };

  const handleCourseChange = (val) => {
    setCourse(val);
    setBranch('');
    setYear('');
  };

  const handleBranchChange = (val) => {
    setBranch(val);
    setYear('');
  };

  const isComplete = universityCode && course && branch && year;

  const handleSubmit = () => {
    if (!isComplete) return;
    onSubmit({ universityCode, course, branch, year: Number(year) });
  };

  const steps = [
    { filled: !!universityCode },
    { filled: !!course },
    { filled: !!branch },
    { filled: !!year },
  ];
  const filledCount = steps.filter((s) => s.filled).length;

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div
              className={clsx(
                'h-1.5 flex-1 rounded-full transition-all duration-500',
                step.filled ? 'bg-primary' : 'bg-border'
              )}
            />
          </div>
        ))}
        <span className="text-xs font-medium text-text-lighter whitespace-nowrap">
          {filledCount}/4
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField
          label="University / Institute"
          icon={GraduationCap}
          value={universityCode}
          onChange={handleUniversityChange}
          options={universityOptions}
          placeholder="Select university"
          disabled={false}
        />
        <SelectField
          label="Course"
          icon={BookOpen}
          value={course}
          onChange={handleCourseChange}
          options={courseOptions}
          placeholder={universityCode ? 'Select course' : 'Select university first'}
          disabled={!universityCode}
        />
        <SelectField
          label="Branch / Specialisation"
          icon={GitBranch}
          value={branch}
          onChange={handleBranchChange}
          options={branchOptions}
          placeholder={course ? 'Select branch' : 'Select course first'}
          disabled={!course}
        />
        <SelectField
          label="Current Year of Study"
          icon={Calendar}
          value={year}
          onChange={setYear}
          options={yearOptions}
          placeholder={branch ? 'Select year' : 'Select branch first'}
          disabled={!branch}
        />
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: isComplete ? 1 : 0.5 }}
        className="pt-2"
      >
        <Button
          onClick={handleSubmit}
          disabled={!isComplete}
          loading={generating}
          icon={Sparkles}
          size="lg"
          className="w-full sm:w-auto"
        >
          {generating ? 'Analysing your curriculum…' : existingInsight ? 'Regenerate Insight' : 'Generate Curriculum Insight'}
        </Button>
        {isComplete && !generating && (
          <p className="text-xs text-text-lighter mt-2">
            This may take a few seconds — AI analysis runs only once and is cached for you.
          </p>
        )}
      </motion.div>
    </div>
  );
}