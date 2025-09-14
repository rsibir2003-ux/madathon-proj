'use client';
export const oceanHealthConfig = {
  temperature_c: { label: 'Temperature (°C)', color: 'hsl(var(--chart-1))' },
  salinity_psu: { label: 'Salinity (PSU)', color: 'hsl(var(--chart-2))' },
  oxygen_mgL: { label: 'Oxygen (mg/L)', color: 'hsl(var(--chart-3))' },
  chlorophyll_ugL: { label: 'Chlorophyll (µg/L)', color: 'hsl(var(--chart-4))' },
  turbidity_NTU: { label: 'Turbidity (NTU)', color: 'hsl(var(--chart-5))' },
  nitrate_uM: { label: 'Nitrate (µM)', color: 'hsl(var(--chart-1))', strokeDasharray: "3 3" },
  phosphate_uM: { label: 'Phosphate (µM)', color: 'hsl(var(--chart-2))', strokeDasharray: "3 3" },
  silicate_uM: { label: 'Silicate (µM)', color: 'hsl(var(--chart-3))', strokeDasharray: "3 3" },
};

const generateSiteData = (siteId: string, siteName: string, region: string, lat: number, lon: number, baseTemp: number, baseSalinity: number, baseOxygen: number) => {
  const data = [];
  const today = new Date();
  const numDays = 90;

  for (let i = 0; i < numDays; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - (numDays - 1 - i));
    
    // Create a slow-moving sine wave over the 90 days for the core metrics
    const dayOfYearSin = Math.sin((i / numDays) * Math.PI * 2);
    const dayOfYearCos = Math.cos((i / numDays) * Math.PI * 2);

    data.push({
      timestamp: date.toISOString(),
      siteId,
      siteName,
      region,
      latitude: lat,
      longitude: lon,
      date: date.toLocaleDateString('default', { month: 'short', day: 'numeric' }),
      temperature_c: parseFloat((baseTemp + dayOfYearSin * 1.5 + (Math.random() - 0.5) * 0.4).toFixed(2)),
      salinity_psu: parseFloat((baseSalinity + dayOfYearCos * 0.3 + (Math.random() - 0.5) * 0.2).toFixed(2)),
      oxygen_mgL: parseFloat((baseOxygen - dayOfYearSin * 0.4 + (Math.random() - 0.5) * 0.1).toFixed(2)),
      chlorophyll_ugL: parseFloat(Math.max(0, 1.2 + dayOfYearSin * 0.8 + Math.random() * 0.4).toFixed(2)),
      turbidity_NTU: parseFloat(Math.max(0, 1.8 + dayOfYearCos * 0.4 + Math.random() * 0.3).toFixed(2)),
      nitrate_uM: parseFloat(Math.max(0, 2.5 + dayOfYearSin * 1.2 + Math.random() * 0.4).toFixed(2)),
      phosphate_uM: parseFloat(Math.max(0, 0.4 + dayOfYearCos * 0.15 + Math.random() * 0.05).toFixed(2)),
      silicate_uM: parseFloat(Math.max(0, 5.5 + dayOfYearSin * 1.8 + Math.random() * 0.6).toFixed(2)),
    });
  }
  return data;
}


export const oceanHealthDataBySite = {
  thiruvananthapuram: generateSiteData('thiruvananthapuram', 'Thiruvananthapuram', 'Laccadive Sea', 8.5241, 76.9366, 28.5, 34.2, 5.6),
  kollam: generateSiteData('kollam', 'Kollam', 'Laccadive Sea', 8.8932, 76.6141, 28.7, 34.1, 5.7),
  alappuzha: generateSiteData('alappuzha', 'Alappuzha', 'Laccadive Sea', 9.4981, 76.3388, 28.8, 34.0, 5.8),
  kochi: generateSiteData('kochi', 'Kochi', 'Laccadive Sea', 9.9312, 76.2673, 29.0, 33.9, 5.9),
  kozhikode: generateSiteData('kozhikode', 'Kozhikode', 'Laccadive Sea', 11.2588, 75.7804, 29.1, 33.8, 6.0),
  kannur: generateSiteData('kannur', 'Kannur', 'Laccadive Sea', 11.8745, 75.3704, 29.2, 33.7, 6.1),
  kasaragod: generateSiteData('kasaragod', 'Kasaragod', 'Laccadive Sea', 12.5089, 74.9803, 29.3, 33.6, 6.2),
};

export const speciesSightingsData = [
    { name: 'Mackerel', value: 340, fill: 'hsl(var(--chart-1))' },
    { name: 'Sardine', value: 275, fill: 'hsl(var(--chart-2))' },
    { name: 'Tuna', value: 190, fill: 'hsl(var(--chart-3))' },
    { name: 'Hake', value: 220, fill: 'hsl(var(--chart-4))' },
    { name: 'Snapper', value: 150, fill: 'hsl(var(--chart-5))' },
    { name: 'Anchovy', value: 410, fill: 'hsl(var(--chart-1))' },
    { name: 'Squid', value: 180, fill: 'hsl(var(--chart-2))' },
    { name: 'Cod', value: 310, fill: 'hsl(var(--chart-3))' },
    { name: 'Pollock', value: 250, fill: 'hsl(var(--chart-4))' },
    { name: 'Haddock', value: 200, fill: 'hsl(var(--chart-5))' },
];

export const taxonomyData = [
  { id: 'TX001', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Scombriformes', family: 'Scombridae', genus: 'Scomber', species: 'S. scombrus' },
  { id: 'TX002', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Clupeiformes', family: 'Clupeidae', genus: 'Sardina', species: 'S. pilchardus' },
  { id: 'TX003', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Scombriformes', family: 'Scombridae', genus: 'Thunnus', species: 'T. thynnus' },
  { id: 'TX004', kingdom: 'Animalia', phylum: 'Mollusca', class: 'Cephalopoda', order: 'Teuthida', family: 'Loliginidae', genus: 'Loligo', species: 'L. vulgaris' },
  { id: 'TX005', kingdom: 'Animalia', phylum: 'Arthropoda', class: 'Malacostraca', order: 'Decapoda', family: 'Nephropidae', genus: 'Homarus', species: 'H. gammarus' },
  { id: 'TX006', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Gadiformes', family: 'Gadidae', genus: 'Gadus', species: 'G. morhua' },
  { id: 'TX007', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Clupeiformes', family: 'Engraulidae', genus: 'Engraulis', species: 'E. encrasicolus' },
  { id: 'TX008', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Perciformes', family: 'Lutjanidae', genus: 'Lutjanus', species: 'L. campechanus' },
  { id: 'TX009', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Gadiformes', family: 'Merlucciidae', genus: 'Merluccius', species: 'M. merluccius' },
  { id: 'TX010', kingdom: 'Animalia', phylum: 'Mollusca', class: 'Bivalvia', order: 'Mytiloida', family: 'Mytilidae', genus: 'Mytilus', species: 'M. edulis' },
  { id: 'TX011', kingdom: 'Animalia', phylum: 'Echinodermata', class: 'Asteroidea', order: 'Forcipulatida', family: 'Asteriidae', genus: 'Asterias', species: 'A. rubens' },
  { id: 'TX012', kingdom: 'Animalia', phylum: 'Cnidaria', class: 'Scyphozoa', order: 'Semaeostomeae', family: 'Ulmaridae', genus: 'Aurelia', species: 'A. aurita' },
];

export const otolithData = [
  { id: 'OT001', species: 'Gadus morhua', collectionDate: '2023-05-12', location: 'North Sea', imageId: 'otolith1' },
  { id: 'OT002', species: 'Salmo salar', collectionDate: '2023-06-21', location: 'Baltic Sea', imageId: 'otolith2' },
  { id: 'OT003', species: 'Pleuronectes platessa', collectionDate: '2023-07-02', location: 'English Channel', imageId: 'otolith3' },
  { id: 'OT004', species: 'Merluccius merluccius', collectionDate: '2023-08-15', location: 'Bay of Biscay', imageId: 'otolith4' },
  { id: 'OT005', species: 'Scomber scombrus', collectionDate: '2023-09-01', location: 'Celtic Sea', imageId: 'otolith5' },
  { id: 'OT006', species: 'Thunnus thynnus', collectionDate: '2023-10-10', location: 'Mediterranean Sea', imageId: 'otolith6' },
  { id: 'OT007', species: 'Engraulis encrasicolus', collectionDate: '2023-11-05', location: 'Adriatic Sea', imageId: 'otolith7' },
  { id: 'OT008', species: 'Sardina pilchardus', collectionDate: '2023-12-18', location: 'Alboran Sea', imageId: 'otolith8' },
  { id: 'OT009', species: 'Lophius piscatorius', collectionDate: '2024-01-22', location: 'Irish Sea', imageId: 'otolith9' },
  { id: 'OT010', species: 'Dicentrarchus labrax', collectionDate: '2024-02-14', location: 'Black Sea', imageId: 'otolith10' },
];

export const ednaData = [
  { id: 'EDNA001', sequenceId: 'KJ654321', collectionDate: '2023-09-10', location: 'Arabian Sea', speciesDetected: 'Thunnus albacares' },
  { id: 'EDNA002', sequenceId: 'MN987654', collectionDate: '2023-09-11', location: 'Arabian Sea', speciesDetected: 'Sardinella longiceps' },
  { id: 'EDNA003', sequenceId: 'AP012345', collectionDate: '2023-09-15', location: 'Bay of Bengal', speciesDetected: 'Rastrelliger kanagurta' },
  { id: 'EDNA004', sequenceId: 'GU543210', collectionDate: '2023-09-18', location: 'Laccadive Sea', speciesDetected: 'Lethrinus nebulosus' },
  { id: 'EDNA005', sequenceId: 'JX123456', collectionDate: '2023-10-02', location: 'Andaman Sea', speciesDetected: 'Pampus argenteus' },
  { id: 'EDNA006', sequenceId: 'KY789012', collectionDate: '2023-10-05', location: 'Timor Sea', speciesDetected: 'Lates calcarifer' },
  { id: 'EDNA007', sequenceId: 'MZ345678', collectionDate: '2023-10-12', location: 'Arafura Sea', speciesDetected: 'Epinephelus coioides' },
  { id: 'EDNA008', sequenceId: 'NC901234', collectionDate: '2023-10-20', location: 'Banda Sea', speciesDetected: 'Katsuwonus pelamis' },
  { id: 'EDNA009', sequenceId: 'OM456789', collectionDate: '2023-11-01', location: 'Celebes Sea', speciesDetected: 'Decapterus russelli' },
  { id: 'EDNA010', sequenceId: 'PQ012345', collectionDate: '2023-11-10', location: 'Sulu Sea', speciesDetected: 'Stolephorus indicus' },
];

export const acousticData = [
  { transectId: 'TR001', date: '2023-11-01', area: 'Area 5', frequency: '38 kHz', svMean: -65.2, biomassEst: 1200.5 },
  { transectId: 'TR002', date: '2023-11-02', area: 'Area 5', frequency: '120 kHz', svMean: -71.8, biomassEst: 850.2 },
  { transectId: 'TR003', date: '2023-11-03', area: 'Area 6', frequency: '38 kHz', svMean: -68.1, biomassEst: 950.0 },
  { transectId: 'TR004', date: '2023-11-04', area: 'Area 6', frequency: '200 kHz', svMean: -75.0, biomassEst: 450.7 },
  { transectId: 'TR005', date: '2023-11-05', area: 'Area 7', frequency: '120 kHz', svMean: -70.5, biomassEst: 1100.8 },
  { transectId: 'TR006', date: '2023-11-06', area: 'Area 7', frequency: '38 kHz', svMean: -64.3, biomassEst: 1500.1 },
  { transectId: 'TR007', date: '2023-11-07', area: 'Area 8', frequency: '200 kHz', svMean: -78.2, biomassEst: 300.4 },
  { transectId: 'TR008', date: '2023-11-08', area: 'Area 8', frequency: '120 kHz', svMean: -72.1, biomassEst: 700.6 },
  { transectId: 'TR009', date: '2023-11-09', area: 'Area 9', frequency: '38 kHz', svMean: -66.9, biomassEst: 1350.9 },
  { transectId: 'TR010', date: '2023-11-10', area: 'Area 9', frequency: '120 kHz', svMean: -73.4, biomassEst: 650.3 },
];

export const oceanHealthData = oceanHealthDataBySite.kochi;
