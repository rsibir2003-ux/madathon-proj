
'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import './monitoring.css';

const InteractiveMap = dynamic(() => import('@/components/monitoring/interactive-map').then(mod => mod.InteractiveMap), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
});

type Vessel = {
    id: string;
    name: string;
    lat: number;
    lng: number;
    typ: string;
    speed: number;
    heading: number;
    status: string;
    trail: [number, number][];
};

export default function MonitoringPage() {
    const [vessels, setVessels] = useState<Vessel[]>([]);
    const [feed, setFeed] = useState<string[]>([]);
    const [counts, setCounts] = useState({ vessels: 0, warnings: 0 });
    const [ecosystem, setEcosystem] = useState({ algae: 'Clear', invasive: 'Clear', buoys: 0, coverage: 0 });
    const [simulationState, setSimulationState] = useState({ running: true, refresh: 10000 });
    const [ticker, setTicker] = useState('');

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1));

    const pushFeed = (text: string) => {
        const time = new Date().toLocaleTimeString();
        setFeed(prev => [`[${time}] ${text}`, ...prev.slice(0, 199)]);
        setTicker(prev => `${time} - ${text}    |    ${prev}`.slice(0, 2000));
    };
    
    useEffect(() => {
        const seedVessels = () => {
            let seededVessels: Vessel[] = [];
            for (let i = 0; i < 1200; i++) {
                const lat = rand(5, 25);
                const lng = rand(65, 95);
                const typ = ['cargo', 'tanker', 'fishing', 'research', 'patrol'][randInt(0, 4)];
                seededVessels.push({ id: 'V' + (100000 + i), name: `Vessel-${i}`, lat, lng, typ, speed: rand(0, 18), heading: randInt(0, 359), status: 'clear', trail: [] });
            }
            setVessels(seededVessels);
        };

        seedVessels();
        pushFeed('✅ System initialized. Simulated vessel grid loaded.');
        pushFeed('🔒 Data integrity: simulated blockchain ledger active.');
        const initialFeeds = ['✅ MSC Chennai cleared customs','⚠️ Matsya Ganga approaching protected zone','🛰️ Satellite feed connected','🌱 Buoy network 95% online'];
        for(let i=0;i<4;i++) {
            setTimeout(() => pushFeed(initialFeeds[i]), i * 300);
        }
    }, []);

    useEffect(() => {
        const stepSimulation = () => {
            setVessels(currentVessels => currentVessels.map(v => {
                let newStatus = v.status;
                if (Math.random() < 0.0008) {
                    newStatus = 'alert';
                    pushFeed(`🚨 ${v.name} (${v.id}) reported suspicious behavior near protected zone.`);
                } else if (Math.random() < 0.002) {
                    newStatus = 'watch';
                    pushFeed(`⚠️ ${v.name} (${v.id}) under watch for unusual movement.`);
                } else {
                    newStatus = 'clear';
                }

                const newHeading = v.heading + (Math.random() - 0.5) * 12;
                const dist = v.speed / 800;
                let newLat = v.lat + Math.cos(newHeading * Math.PI / 180) * dist;
                let newLng = v.lng + Math.sin(newHeading * Math.PI / 180) * dist;

                if (newLat > 28) newLat = 5; if (newLat < 2) newLat = 28;
                if (newLng > 95) newLng = 65; if (newLng < 65) newLng = 95;

                const newTrail: [number, number][] = [...v.trail, [newLat, newLng]].slice(-8);

                return { ...v, lat: newLat, lng: newLng, heading: newHeading, status: newStatus, trail: newTrail };
            }));

            if (Math.random() < 0.08) pushFeed(`🛰️ Satellite detected algal bloom expansion ~${randInt(5, 80)} km²`);
            if (Math.random() < 0.03) pushFeed(`🌱 Sensor buoy ${randInt(1000, 2000)} reports microplastic spike`);
            if (Math.random() < 0.02) pushFeed(`🌊 Cyclone track updated — expected landfall in ${randInt(24, 96)} hrs`);
            
            setEcosystem(prev => {
                const states = ['Clear', 'Watch', 'Active'];
                const algae = Math.random() < 0.92 ? states[0] : Math.random() < 0.6 ? states[1] : states[2];
                const invasive = Math.random() < 0.98 ? 'Clear' : 'Watch';
                return {
                    algae,
                    invasive,
                    buoys: Math.floor(800 + Math.random() * 500),
                    coverage: Math.floor(70 + Math.random() * 30),
                };
            });
        };
        
        if (simulationState.running) {
            const intervalId = setInterval(stepSimulation, simulationState.refresh);
            return () => clearInterval(intervalId);
        }
    }, [simulationState]);

    useEffect(() => {
      setCounts({
        vessels: vessels.length,
        warnings: vessels.filter(v => v.status !== 'clear').length
      });
    }, [vessels]);

    const handleRefreshChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSimulationState(s => ({ ...s, refresh: parseInt(e.target.value) * 1000 }));
    };

    const handlePauseToggle = () => {
        setSimulationState(s => ({ ...s, running: !s.running }));
    };

    const getStatusStyle = (status: string) => {
        if(status === 'Active') return { color: 'var(--danger)' };
        if(status === 'Watch') return { color: 'var(--warn)' };
        return { color: 'var(--ok)' };
    }

    return (
        <div id="app" className="app">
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
                    <select id="refreshSelect" value={simulationState.refresh / 1000} onChange={handleRefreshChange} className="bg-transparent border border-white/10 rounded-md p-1">
                        <option value="5">5s</option>
                        <option value="10">10s</option>
                        <option value="20">20s</option>
                        <option value="60">60s</option>
                    </select>
                    <button id="pauseBtn" onClick={handlePauseToggle}>{simulationState.running ? 'Pause' : 'Resume'}</button>
                    <button id="exportPdf" onClick={() => alert('PDF export simulated.')}>Export PDF</button>
                </div>
            </header>

            <div className="main-map card" style={{ padding: 0 }}>
                <InteractiveMap vessels={vessels} />
            </div>

            <aside className="side">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div className="section-title">Recent Activity Log</div>
                    <div className="activity-log">
                        <div id="feed" className="feed">
                            {feed.map((item, i) => <div key={i} className="feed-item">{item}</div>)}
                        </div>
                        <div style={{ marginTop: '8px' }} className="stat-row">
                            <div className="stat"><strong>{counts.vessels}</strong>Vessels Tracked</div>
                            <div className="stat"><strong>{counts.warnings}</strong>Active Warnings</div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="section-title">Live Ecosystem Status</div>
                    <div className="ecos-row">
                        <div style={{ padding: '10px' }}>
                            <div style={{ fontSize: '13px', color: '#9fd8ff', marginBottom: '6px' }}>Algal Bloom</div>
                            <div id="algaeStatus" style={getStatusStyle(ecosystem.algae)}>{ecosystem.algae}</div>
                        </div>
                        <div style={{ padding: '10px' }}>
                            <div style={{ fontSize: '13px', color: '#9fd8ff', marginBottom: '6px' }}>Invasive Species</div>
                            <div id="invasiveStatus" style={getStatusStyle(ecosystem.invasive)}>{ecosystem.invasive}</div>
                        </div>
                    </div>
                    <div style={{ height: '10px' }}></div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="section-title">Sensor Network</div>
                        <div style={{ fontSize: '13px', color: '#9fd8ff' }}>Operational</div>
                    </div>
                    <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                        <div className="stat" style={{ flex: 1 }}><strong>{ecosystem.buoys}</strong> Buoys Online</div>
                        <div className="stat" style={{ flex: 1 }}><strong>{ecosystem.coverage}%</strong> Coverage</div>
                    </div>
                </div>

                <div className="card">
                    <div className="section-title">Live Ticker</div>
                    <div className="ticker"><div id="tickerInner" className="ticker-inner">{ticker}</div></div>
                    <div style={{ height: '8px' }}></div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="legend"><div className="dot green"></div>Clear <div style={{ width: '8px' }}></div><div className="dot yellow"></div>Watch <div style={{ width: '8px' }}></div><div className="dot red"></div>Alert</div>
                        <div className="footer-note">Gov Command Mock • Simulated Live Data</div>
                    </div>
                </div>
            </aside>
        </div>
    </>
  );
}
