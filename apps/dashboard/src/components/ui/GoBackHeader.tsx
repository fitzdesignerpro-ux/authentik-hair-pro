// components/common/GoBackHeaderSimple.tsx
import React from 'react';
import { ArrowLeft, LucideIcon } from 'lucide-react';

export interface ActionButtonConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: 'primary';
}

export interface GoBackHeaderSimpleProps {
  title: string;
  onBack: () => void;
  actions?: ActionButtonConfig[];
  className?: string;
}

const GoBackHeaderSimple: React.FC<GoBackHeaderSimpleProps> = ({
  title,
  onBack,
  actions = [],
  className = '',
}) => {
  return (
    <div className={`sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm ${className}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={onBack}
              className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Retour"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 truncate">{title}</h1>
          </div>
          
          {actions.length > 0 && (
            <div className="flex-shrink-0 flex gap-2">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    onClick={action.onClick}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{action.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoBackHeaderSimple;