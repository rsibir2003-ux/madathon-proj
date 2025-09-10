import { DashboardShell } from "@/components/dashboard-shell";
import { ReportForm } from "@/components/reports/report-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
    return (
        <DashboardShell>
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Report Generation</CardTitle>
                    <CardDescription>
                        Generate detailed summaries of oceanographic trends, ecosystem health, and species distribution with actionable insights.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ReportForm />
                </CardContent>
            </Card>
        </DashboardShell>
    );
}
