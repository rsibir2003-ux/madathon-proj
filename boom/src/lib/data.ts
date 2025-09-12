export const oceanHealthData = [
  { timestamp: '2024-05-01T00:00:00Z', location_id: 1, temperature_c: 22.1, salinity_psu: 34.2, oxygen_mgL: 5.8, chlorophyll_ugL: 0.8, turbidity_NTU: 1.2, nitrate_uM: 2.1, phosphate_uM: 0.3, silicate_uM: 5.5, current_speed_ms: 0.2, current_direction_deg: 180 },
  { timestamp: '2024-05-02T00:00:00Z', location_id: 1, temperature_c: 22.3, salinity_psu: 34.1, oxygen_mgL: 5.9, chlorophyll_ugL: 1.1, turbidity_NTU: 1.5, nitrate_uM: 1.9, phosphate_uM: 0.4, silicate_uM: 5.2, current_speed_ms: 0.3, current_direction_deg: 175 },
  { timestamp: '2024-05-03T00:00:00Z', location_id: 1, temperature_c: 22.2, salinity_psu: 34.3, oxygen_mgL: 5.7, chlorophyll_ugL: 1.5, turbidity_NTU: 1.8, nitrate_uM: 2.5, phosphate_uM: 0.5, silicate_uM: 6.1, current_speed_ms: 0.2, current_direction_deg: 185 },
  { timestamp: '2024-05-04T00:00:00Z', location_id: 1, temperature_c: 22.5, salinity_psu: 34.5, oxygen_mgL: 5.6, chlorophyll_ugL: 2.1, turbidity_NTU: 2.2, nitrate_uM: 3.1, phosphate_uM: 0.6, silicate_uM: 6.8, current_speed_ms: 0.4, current_direction_deg: 190 },
  { timestamp: '2024-05-05T00:00:00Z', location_id: 1, temperature_c: 22.8, salinity_psu: 34.8, oxygen_mgL: 5.5, chlorophyll_ugL: 1.8, turbidity_NTU: 2.0, nitrate_uM: 2.8, phosphate_uM: 0.5, silicate_uM: 6.5, current_speed_ms: 0.3, current_direction_deg: 195 },
  { timestamp: '2024-05-06T00:00:00Z', location_id: 1, temperature_c: 23.1, salinity_psu: 35.1, oxygen_mgL: 5.4, chlorophyll_ugL: 1.4, turbidity_NTU: 1.6, nitrate_uM: 2.4, phosphate_uM: 0.4, silicate_uM: 6.2, current_speed_ms: 0.2, current_direction_deg: 200 },
  { timestamp: '2024-05-07T00:00:00Z', location_id: 1, temperature_c: 23.4, salinity_psu: 35.2, oxygen_mgL: 5.3, chlorophyll_ugL: 1.2, turbidity_NTU: 1.3, nitrate_uM: 2.2, phosphate_uM: 0.3, silicate_uM: 5.8, current_speed_ms: 0.3, current_direction_deg: 205 },
  { timestamp: '2024-05-08T00:00:00Z', location_id: 1, temperature_c: 23.2, salinity_psu: 35.0, oxygen_mgL: 5.5, chlorophyll_ugL: 1.0, turbidity_NTU: 1.1, nitrate_uM: 2.0, phosphate_uM: 0.3, silicate_uM: 5.6, current_speed_ms: 0.2, current_direction_deg: 200 },
  { timestamp: '2024-05-09T00:00:00Z', location_id: 1, temperature_c: 23.0, salinity_psu: 34.9, oxygen_mgL: 5.6, chlorophyll_ugL: 1.3, turbidity_NTU: 1.4, nitrate_uM: 2.3, phosphate_uM: 0.4, silicate_uM: 6.0, current_speed_ms: 0.3, current_direction_deg: 195 },
  { timestamp: '2024-05-10T00:00:00Z', location_id: 1, temperature_c: 22.8, salinity_psu: 34.7, oxygen_mgL: 5.7, chlorophyll_ugL: 1.6, turbidity_NTU: 1.7, nitrate_uM: 2.6, phosphate_uM: 0.5, silicate_uM: 6.4, current_speed_ms: 0.2, current_direction_deg: 190 },
  { timestamp: '2024-05-11T00:00:00Z', location_id: 1, temperature_c: 22.6, salinity_psu: 34.6, oxygen_mgL: 5.8, chlorophyll_ugL: 1.2, turbidity_NTU: 1.5, nitrate_uM: 2.2, phosphate_uM: 0.4, silicate_uM: 5.9, current_speed_ms: 0.3, current_direction_deg: 185 },
  { timestamp: '2024-05-12T00:00:00Z', location_id: 1, temperature_c: 22.4, salinity_psu: 34.4, oxygen_mgL: 5.9, chlorophyll_ugL: 0.9, turbidity_NTU: 1.3, nitrate_uM: 1.8, phosphate_uM: 0.3, silicate_uM: 5.4, current_speed_ms: 0.2, current_direction_deg: 180 },
].map(d => ({...d, month: new Date(d.timestamp).toLocaleString('default', { month: 'short' })}));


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
