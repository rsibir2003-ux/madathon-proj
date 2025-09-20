'use client';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ArrowDown, ArrowUp } from "lucide-react";

const parameters = [
    { name: 'Alkalinity', date: '07 April 2018', status: 'increase', percentage: '32%' },
    { name: 'Arsenic', date: '15 March 2018', status: 'decrease', percentage: '47%' },
    { name: 'Boron', date: '10 March 2018', status: 'increase', percentage: '53%' },
    { name: 'Cadmium', date: '07 March 2018', status: 'decrease', percentage: '25%' },
    { name: 'Conductivity', date: '02 March 2018', status: 'increase', percentage: '12%' },
    { name: 'Copper', date: '01 March 2018', status: 'increase', percentage: '25%' },
]

export function ParametersTestedTable() {
    return (
        <Table>
            <TableHeader>
                <TableRow className="border-b border-border/20">
                    <TableHead>Parameter</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {parameters.map((param) => (
                    <TableRow key={param.name} className="border-b-0">
                        <TableCell className="font-medium">{param.name}</TableCell>
                        <TableCell className="text-muted-foreground">{param.date}</TableCell>
                        <TableCell>
                            {param.status === 'increase' ? 
                                <ArrowUp className="text-green-500" /> : 
                                <ArrowDown className="text-red-500" />
                            }
                        </TableCell>
                        <TableCell className="text-right font-semibold">{param.percentage}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
