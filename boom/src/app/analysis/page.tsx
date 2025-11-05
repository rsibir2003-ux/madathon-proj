import { DashboardShell } from "@/components/dashboard-shell";
import { AnalysisForm } from "@/components/analysis/analysis-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AnalysisPage() {
    return (
        <DashboardShell>
            <Card>
                <CardHeader>
                    <CardTitle>Cross-Disciplinary Correlation Analysis</CardTitle>
                    <CardDescription>
                        Use AI to find hidden relationships between ocean parameters, biodiversity, fish distribution, and ecosystem health.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AnalysisForm />
                </CardContent>
            </Card>
        </DashboardShell>
    );
}
