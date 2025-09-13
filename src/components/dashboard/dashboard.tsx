'use client';

import React from 'react';
import { KpiCard } from './kpi-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { WaterQualityChart } from './water-quality-chart';
import { ParametersTestedTable } from './parameters-tested-table';
import { TotalSalesChart } from './total-sales-chart';

export function Dashboard() {

  const kpiData = [
    { title: 'Chromium', value: '4.0', unit: 'ppm', change: '+5.25%', changeType: 'increase' },
    { title: 'Arsenic', value: '1.5', unit: 'ppm', change: '-1.20%', changeType: 'decrease' },
    { title: 'Boron', value: '1.2', unit: 'ppm', change: '+3.72%', changeType: 'increase' },
    { title: 'Cadmium', value: '3.2', unit: 'ppb', change: '-0.85%', changeType: 'decrease' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
            <KpiCard
                key={kpi.title}
                title={kpi.title}
                value={`${kpi.value} ${kpi.unit}`}
                change={kpi.change}
                changeType={kpi.changeType as 'increase' | 'decrease'}
            />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Water Quality</CardTitle>
            </CardHeader>
            <CardContent>
                <WaterQualityChart />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Total Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <TotalSalesChart />
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Parameters Tested</CardTitle>
          </CardHeader>
          <CardContent>
            <ParametersTestedTable />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
