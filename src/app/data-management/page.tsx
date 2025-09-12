import { DashboardShell } from '@/components/dashboard-shell';
import { IngestionForm } from '@/components/data-management/ingestion-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataManagementPage() {
  return (
    <DashboardShell>
      <Card>
        <CardHeader>
          <CardTitle>Data Ingestion & Standardization</CardTitle>
          <CardDescription>
            Upload or paste raw data to be standardized by the AI into a consistent format. Supports CSV, TSV, GeoParquet, and more.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <IngestionForm />
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
