import { ReactNode } from 'react';

interface CalloutProps {
  type: 'tip' | 'warning' | 'checklist' | 'download';
  children: ReactNode;
  title?: string;
}

const calloutConfig = {
  tip: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    icon: '💡',
    label: 'Pro Tip',
    text: 'text-yellow-900',
  },
  warning: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    icon: '⚠️',
    label: 'When to See a Doctor',
    text: 'text-red-900',
  },
  checklist: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: '✅',
    label: 'Quick Checklist',
    text: 'text-green-900',
  },
  download: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: '📎',
    label: 'Free Download',
    text: 'text-blue-900',
  },
};

export function Callout({ type, children, title }: CalloutProps) {
  const config = calloutConfig[type];

  return (
    <div className={`${config.bg} border-l-4 ${config.border} p-4 md:p-6 rounded-lg my-6 ${config.text}`}>
      <div className="flex gap-3">
        <span className="text-2xl flex-shrink-0">{config.icon}</span>
        <div>
          <h4 className="font-bold mb-2">{title || config.label}</h4>
          <div className="prose prose-sm max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
