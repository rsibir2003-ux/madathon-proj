import { DashboardShell } from "@/components/dashboard-shell";
import { MonitoringForm } from "@/components/monitoring/monitoring-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function MonitoringPage() {
    return (
        <DashboardShell>
            <Card>
                <CardHeader>
                    <CardTitle>Real-Time Decision Support</CardTitle>
                    <CardDescription>
                        Receive AI recommendations during live oceanographic or fisheries monitoring events.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <MonitoringForm />
                </CardContent>
            </Card>
        </DashboardShell>
    );
}
