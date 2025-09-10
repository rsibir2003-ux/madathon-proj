import { DashboardShell } from '@/components/dashboard-shell';
import { Dashboard } from '@/components/dashboard/dashboard';

export default function DashboardPage() {
  return (
    <DashboardShell>
      <Dashboard />
    </DashboardShell>
  );
}
