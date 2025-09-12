import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Kerala Governance Intelligence Platform</CardTitle>
            <CardDescription>
              Welcome to KGIP. Select a dashboard from the sidebar to begin.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </DashboardShell>
  );
}
