import { DashboardShell } from '@/components/dashboard-shell';
import { FileIngestionDashboard } from '@/components/data-management/file-ingestion-dashboard';

export default function DataManagementPage() {
  return (
    <DashboardShell>
      <FileIngestionDashboard />
    </DashboardShell>
  );
}
