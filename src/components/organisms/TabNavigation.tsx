import { Tab, TabId } from '../../types/customer';

export interface TabNavigationProps {
  tabs: Tab[];
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
}

export function TabNavigation({ tabs, activeTab, onTabChange }: TabNavigationProps) {
  return (
    <nav className="w-full px-6 border-b border-structure-border bg-white/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex gap-1 min-w-max">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                relative py-3.5 px-4
                text-sm font-medium
                whitespace-nowrap
                transition-colors duration-200
                rounded-t-lg
                ${isActive 
                  ? 'text-accent-cobalt' 
                  : 'text-ink-muted hover:text-ink hover:bg-surface-sunken'
                }
              `}
            >
              {tab.label}
              {isActive && (
                <span 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cobalt rounded-full"
                  style={{
                    animation: 'scaleIn 200ms cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
