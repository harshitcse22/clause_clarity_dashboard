import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  FileText, 
  BarChart3, 
  FileSpreadsheet, 
  Settings, 
  Upload,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Insights', href: '/insights', icon: FileText },
  { name: 'Reports', href: '/reports', icon: FileSpreadsheet },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const Sidebar = ({ onUploadClick }) => {
  const location = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Brand */}
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <NavLink to="/dashboard" className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
              ContractFlow
            </h1>
          </div>
        </NavLink>
      </div>

      {/* Upload Button */}
      <div className="p-4">
        <Button 
          onClick={onUploadClick}
          className="w-full bg-gradient-primary hover:opacity-90 shadow-glow"
        >
          <Upload className="mr-2 h-4 w-4" />
          Upload Contract
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                "group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </div>
              {isActive && (
                <ChevronRight className="h-4 w-4" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-sidebar-foreground/60">
          <p className="font-medium">Contract Dashboard v1.0</p>
          <p>Powered by AI Risk Analysis</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;