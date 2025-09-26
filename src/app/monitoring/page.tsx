'use client';
import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { DashboardShell } from '@/components/dashboard-shell';
import './monitoring.css';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';

const InteractiveMap = dynamic(() => import('@/components/monitoring/interactive-map').then(mod => mod.InteractiveMap), {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full">Loading Map...</div>
});

const N_VESSELS = 1200;

const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1));

const initialVessels = () => {
    const vessels = [];
    for (let i = 0; i < N_VESSELS; i++) {
        const lat = rand(5, 25);
        const lng = rand(65, 95);
        const typ = ['cargo', 'tanker', 'fishing', 'research', 'patrol'][randInt(0, 4)];
        vessels.push({ id: 'V' + (100000 + i), name: `Vessel-${i}`, lat, lng, typ, speed: rand(0, 18), heading: randInt(0, 359), status: 'clear', trail: [] });
    }
    return vessels;
};


export default function MonitoringPage() {
    const [vessels, setVessels] = useState<any[]>([]);
    const [feed, setFeed] = useState<string[]>([]);
    const [ticker, setTicker] = useState('');
    const [algaeStatus, setAlgaeStatus] = useState({ text: 'Clear', color: 'var(--ok)'});
    const [invasiveStatus, setInvasiveStatus] = useState({ text: 'Clear', color: 'var(--ok)'});
    const [buoyCount, setBuoyCount] = useState(0);
    const [coverage, setCoverage] = useState(0);
    const [warningsCount, setWarningsCount] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(10000);

    const simulationStateRef = useRef({ vessels: initialVessels() });

    const pushFeed = (text: string) => {
        const time = new Date().toLocaleTimeString();
        const newItem = `[${time}] ${text}`;
        setFeed(prev => [newItem, ...prev.slice(0, 199)]);
        setTicker(prev => `${newItem}    |    ${prev}`.slice(0, 2000));
    };

    useEffect(() => {
        pushFeed('✅ System initialized. Simulated vessel grid loaded.');
        pushFeed('🔒 Data integrity: simulated blockchain ledger active.');
        ['✅ MSC Chennai cleared customs', '⚠️ Matsya Ganga approaching protected zone', '🛰️ Satellite feed connected', '🌱 Buoy network 95% online'].forEach((item, i) => {
            setTimeout(() => pushFeed(item), i * 150);
        });
    }, []);

    useEffect(() => {
        if (isPaused) return;

        const stepSimulation = () => {
            let newVessels = [...simulationStateRef.current.vessels];
            let newWarnings = 0;

            for (const v of newVessels) {
                const r = Math.random();
                v.heading += (r - 0.5) * 12;
                const dist = v.speed / 800;
                const dlat = Math.cos(v.heading * Math.PI / 180) * dist;
                const dlng = Math.sin(v.heading * Math.PI / 180) * dist;
                v.lat += dlat;
                v.lng += dlng;

                if (v.lat > 28) v.lat = 5; if (v.lat < 2) v.lat = 28;
                if (v.lng > 95) v.lng = 65; if (v.lng < 65) v.lng = 95;
                
                v.trail.push([v.lat, v.lng]);
                if (v.trail.length > 8) v.trail.shift();

                const p = Math.random();
                if (p < 0.0009) {
                    v.status = 'alert';
                    pushFeed(`🚨 ${v.name} (${v.id}) reported suspicious behavior near protected zone.`);
                } else if (p < 0.02) {
                    v.status = 'watch';
                    pushFeed(`⚠️ ${v.name} (${v.id}) under watch for unusual movement.`);
                } else {
                    v.status = 'clear';
                }

                if (v.status !== 'clear') newWarnings++;
            }

            simulationStateRef.current.vessels = newVessels;
            setVessels(newVessels);
            setWarningsCount(newWarnings);

            // Ecosystem updates
            const algaeStates = ['Clear', 'Watch', 'Active'];
            const a = Math.random() < 0.92 ? algaeStates[0] : Math.random() < 0.6 ? algaeStates[1] : algaeStates[2];
            setAlgaeStatus({ text: a, color: a === 'Active' ? 'var(--danger)' : a === 'Watch' ? 'var(--warn)' : 'var(--ok)' });

            const inv = Math.random() < 0.98 ? 'Clear' : 'Watch';
            setInvasiveStatus({ text: inv, color: inv === 'Clear' ? 'var(--ok)' : 'var(--warn)' });
            
            setBuoyCount(randInt(800, 1300));
            setCoverage(randInt(70, 100));

            if (Math.random() < 0.08) pushFeed(`🛰️ Satellite detected algal bloom expansion ~${randInt(5, 80)} km²`);
            if (Math.random() < 0.03) pushFeed(`🌱 Sensor buoy ${randInt(1000, 2000)} reports microplastic spike`);
            if (Math.random() < 0.02) pushFeed(`🌊 Cyclone track updated — expected landfall in ${randInt(24, 96)} hrs`);
        };

        const intervalId = setInterval(stepSimulation, refreshInterval);
        return () => clearInterval(intervalId);
    }, [isPaused, refreshInterval]);


    const handleExport = () => {
      pushFeed('📄 PDF Report generated (simulated).');
      alert('PDF export simulated in mock.');
    };

    return (
        <div className="app">
            <header>
                <div className="brand">
                    <div className="logo">AI</div>
                    <div>
                        <h1>AquaInsight — Real-Time Command Center</h1>
                        <div style={{ fontSize: '12px', color: '#93bfe0' }}>Live simulation • Government-grade UI • Auto-updating activity & ecosystem feeds</div>
                    </div>
                </div>
                <div className="controls">
                    <label style={{ fontSize: '12px', color: '#9fd8ff' }}>Refresh:</label>
                    <Select value={String(refreshInterval/1000)} onValueChange={(val) => setRefreshInterval(Number(val) * 1000)}>
                         <SelectTrigger className="w-[80px] h-8 bg-transparent border-white/10" />
                         <SelectContent>
                            <SelectItem value="5">5s</SelectItem>
                            <SelectItem value="10">10s</SelectItem>
                            <SelectItem value="20">20s</SelectItem>
                            <SelectItem value="60">60s</SelectItem>
                         </SelectContent>
                    </Select>
                    <Button variant="ghost" onClick={() => setIsPaused(!isPaused)} className="h-8">{isPaused ? 'Resume' : 'Pause'}</Button>
                    <Button variant="ghost" onClick={handleExport} className="h-8">Export PDF</Button>
                </div>
            </header>

            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 1}} className="main-map card" style={{ padding: 0 }}>
                <InteractiveMap vessels={vessels} />
            </motion.div>

            <aside className="side">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="section-title">Recent Activity Log</div>
                    <div className="activity-log">
                        <div id="feed" className="feed">
                            {feed.map((item, i) => <div key={i} className="feed-item">{item}</div>)}
                        </div>
                        <div style={{ marginTop: '8px' }} className="stat-row">
                            <div className="stat"><strong>{vessels.length}</strong>Vessels Tracked</div>
                            <div className="stat"><strong>{warningsCount}</strong>Active Warnings</div>
                        </div>
                    </div>
                </div>
                <div className="card">
                    <div className="section-title">Live Ecosystem Status</div>
                    <div className="ecos-row">
                        <div style={{ padding: '10px' }}>
                            <div style={{ fontSize: '13px', color: '#9fd8ff', marginBottom: '6px' }}>Algal Bloom</div>
                            <div style={{ color: algaeStatus.color }}>{algaeStatus.text}</div>
                        </div>
                        <div style={{ padding: '10px' }}>
                            <div style={{ fontSize: '13px', color: '#9fd8ff', marginBottom: '6px' }}>Invasive Species</div>
                            <div style={{ color: invasiveStatus.color }}>{invasiveStatus.text}</div>
                        </div>
                    </div>
                    <div style={{ height: '10px' }}></div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="section-title">Sensor Network</div>
                        <div style={{ fontSize: '13px', color: '#9fd8ff' }}>Operational</div>
                    </div>
                    <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                        <div className="stat" style={{ flex: 1 }}><strong>{buoyCount}</strong> Buoys Online</div>
                        <div className="stat" style={{ flex: 1 }}><strong>{coverage}%</strong> Coverage</div>
                    </div>
                </div>
                <div className="card">
                    <div className="section-title">Live Ticker</div>
                    <div className="ticker"><div className="ticker-inner">{ticker}</div></div>
                    <div style={{ height: '8px' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="legend"><div className="dot green"></div>Clear <div style={{ width: '8px' }}></div><div className="dot yellow"></div>Watch <div style={{ width: '8px' }}></div><div className="dot red"></div>Alert</div>
                        <div className="footer-note">Gov Command Mock • Simulated Live Data</div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
