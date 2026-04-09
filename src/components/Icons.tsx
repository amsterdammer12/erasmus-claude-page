const defaultProps = {
  width: 28,
  height: 28,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
};

export function ExpenseIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5s-2 .5-2 1.5 1 1.5 2 2 2 1 2 2-1 1.5-2 1.5-2-.5-2.5-1.5" />
      <path d="M12 6.5v1M12 16.5v1" />
    </svg>
  );
}

export function NotesIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 11h6M9 15h3" />
    </svg>
  );
}

export function HabitIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2 2 5-5" />
    </svg>
  );
}

export function PortfolioIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

export function EventIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4M16 3v4" />
      <circle cx="12" cy="15" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EmailIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function CourseIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <path d="M4 19V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v13" />
      <path d="M8 19V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v13" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} className={className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h3" />
    </svg>
  );
}

export function WarningIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} width={16} height={16} className={className}>
      <path d="M12 3L21.5 19.5H2.5L12 3z" viewBox="0 0 24 24" />
      <circle cx="12" cy="16" r="0.5" fill="currentColor" stroke="none" />
      <path d="M12 10v3.5" />
    </svg>
  );
}

export function ClockIcon({ className }: { className?: string }) {
  return (
    <svg {...defaultProps} width={16} height={16} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}
