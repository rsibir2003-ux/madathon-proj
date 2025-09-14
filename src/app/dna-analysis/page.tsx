import { DashboardShell } from "@/components/dashboard-shell";
import { DnaAnalysisForm } from "@/components/dna-analysis/analysis-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dna } from "lucide-react";

export default function DnaAnalysisPage() {
    return (
        <DashboardShell>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                         <Dna className="w-8 h-8 text-primary" />
                        <div>
                            <CardTitle>AI-Powered DNA Sequence Analyzer</CardTitle>
                            <CardDescription>
                                Paste a raw DNA sequence (A, C, G, T) to receive an AI-driven bioinformatics analysis.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <DnaAnalysisForm />
                </CardContent>
            </Card>
        </DashboardShell>
    );
}
