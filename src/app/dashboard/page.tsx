import { DashboardShell } from '@/components/dashboard-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Droplets, Fish, Thermometer } from 'lucide-react';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { OceanHealthChart } from '@/components/dashboard/ocean-health-chart';
import { SpeciesSightingChart } from '@/components/dashboard/species-sighting-chart';

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="grid gap-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Avg. Temperature"
            value="24.5°C"
            change="+1.2%"
            icon={<Thermometer className="h-6 w-6 text-primary" />}
            changeType="increase"
          />
          <KpiCard
            title="Avg. Salinity"
            value="34.8 PSU"
            change="-0.5%"
            icon={<Droplets className="h-6 w-6 text-primary" />}
            changeType="decrease"
          />
          <KpiCard
            title="Species Diversity"
            value="1,280"
            change="+54"
            icon={<Fish className="h-6 w-6 text-primary" />}
            changeType="increase"
          />
          <KpiCard
            title="Fisheries Value"
            value="$1.2M"
            change="+8.1%"
            icon={<DollarSign className="h-6 w-6 text-primary" />}
            changeType="increase"
          />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Ocean Health Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <OceanHealthChart />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top Species Sightings</CardTitle>
            </CardHeader>
            <CardContent>
              <SpeciesSightingChart />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
