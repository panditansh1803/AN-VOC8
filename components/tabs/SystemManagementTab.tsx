import React, { useState } from 'react';
import { SystemStatus } from '../../types';
// FIX: Removed unused SignalIcon import which was not exported from Icons.
import { CheckCircleIcon, ExclamationCircleIcon } from '../common/Icons';

const SystemManagementTab: React.FC = () => {
  const [status, setStatus] = useState<SystemStatus>({ api: 'online', db: 'online' });

  const StatusIndicator: React.FC<{ status: 'online' | 'degraded' | 'offline'; label: string }> = ({ status, label }) => {
    const color = status === 'online' ? 'text-green-400' : status === 'degraded' ? 'text-yellow-400' : 'text-red-400';
    const Icon = status === 'online' ? CheckCircleIcon : ExclamationCircleIcon;
    return (
      <div className="flex items-center justify-between bg-primary/50 p-4 rounded-lg">
        <span className="font-medium">{label}</span>
        <div className={`flex items-center gap-2 font-semibold ${color}`}>
          <Icon className="h-5 w-5" />
          <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-light">System Management</h2>
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-dark-text">System Status</h3>
          <div className="bg-secondary p-6 rounded-lg shadow-lg space-y-4">
            <StatusIndicator status={status.api} label="Gemini API" />
            <StatusIndicator status={status.db} label="Vector Database (ChromaDB)" />
            <StatusIndicator status="online" label="Web Search Index (IndianKanoon)" />
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 text-dark-text">Configuration</h3>
          <div className="bg-secondary p-6 rounded-lg shadow-lg space-y-4">
            <p className="text-slate-400">System configuration options will be available here. (Mock UI)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemManagementTab;