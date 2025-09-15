










export type OtolithSample = {
  id: string;
  species: string;
  collectionDate: string;
  location: string;
  imageId: string;
  ageYears: number;
  lengthMm: number;
  weightG: number;
  analysisDate: string;
  analyst: string;
  growthRateMmPerYear: number;
  environmentalMarkers: {
    'Sr/Ca': number; // Strontium/Calcium ratio
    'Ba/Ca': number; // Barium/Calcium ratio
    'Mg/Ca': number; // Magnesium/Calcium ratio
    'Zn/Ca': number; // Zinc/Calcium ratio
  };
};

const analysts = ['Dr. Aris', 'Dr. Chen', 'Dr. Boyer'];
const locations = ['North Sea', 'Baltic Sea', 'English Channel', 'Bay of Biscay', 'Celtic Sea', 'Mediterranean Sea', 'Adriatic Sea', 'Alboran Sea', 'Irish Sea', 'Black Sea'];
const speciesList = ['Gadus morhua', 'Salmo salar', 'Pleuronectes platessa', 'Merluccius merluccius', 'Scomber scombrus', 'Thunnus thynnus', 'Engraulis encrasicolus', 'Sardina pilchardus', 'Lophius piscatorius', 'Dicentrarchus labrax'];

const generateOtolithData = (count: number): OtolithSample[] => {
  const data: OtolithSample[] = [];
  for (let i = 0; i < count; i++) {
    const age = Math.floor(Math.random() * 15) + 2;
    const length = 150 + age * (20 + Math.random() * 10) + (Math.random() - 0.5) * 40;
    const weight = Math.pow(length / 10, 3) * 0.01 + (Math.random() - 0.5) * 50;
    const collectionDate = new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
    const analysisDate = new Date(collectionDate.getTime() + (Math.random() * 30 * 24 * 60 * 60 * 1000));

    data.push({
      id: `OT${String(i + 1).padStart(3, '0')}`,
      species: speciesList[i % speciesList.length],
      collectionDate: collectionDate.toLocaleDateString('en-CA'),
      location: locations[i % locations.length],
      imageId: `otolith${(i % 10) + 1}`,
      ageYears: age,
      lengthMm: Math.round(length),
      weightG: Math.round(weight),
      analysisDate: analysisDate.toLocaleDateString('en-CA'),
      analyst: analysts[i % analysts.length],
      growthRateMmPerYear: parseFloat((length / age).toFixed(2)),
      environmentalMarkers: {
        'Sr/Ca': parseFloat((0.8 + Math.random() * 0.4).toFixed(3)),
        'Ba/Ca': parseFloat((0.005 + Math.random() * 0.01).toFixed(4)),
        'Mg/Ca': parseFloat((1.2 + Math.random() * 0.5).toFixed(3)),
        'Zn/Ca': parseFloat((0.02 + Math.random() * 0.03).toFixed(4)),
      }
    });
  }
  return data;
};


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
      month: date.toLocaleString('default', { month: 'short' }),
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
  // Kerala Coast
  thiruvananthapuram: generateSiteData('thiruvananthapuram', 'Thiruvananthapuram', 'Laccadive Sea', 8.5241, 76.9366, 28.5, 34.2, 5.6),
  kollam: generateSiteData('kollam', 'Kollam', 'Laccadive Sea', 8.8932, 76.6141, 28.7, 34.1, 5.7),
  alappuzha: generateSiteData('alappuzha', 'Alappuzha', 'Laccadive Sea', 9.4981, 76.3388, 28.8, 34.0, 5.8),
  kochi: generateSiteData('kochi', 'Kochi (Ernakulam)', 'Laccadive Sea', 9.9312, 76.2673, 29.0, 33.9, 5.9),
  kozhikode: generateSiteData('kozhikode', 'Kozhikode', 'Laccadive Sea', 11.2588, 75.7804, 29.2, 33.8, 6.0),
  kannur: generateSiteData('kannur', 'Kannur', 'Laccadive Sea', 11.8745, 75.3704, 29.3, 33.7, 6.1),
  kasaragod: generateSiteData('kasaragod', 'Kasaragod', 'Laccadive Sea', 12.5089, 74.9803, 29.4, 33.6, 6.2),

  // West Coast
  mumbai: generateSiteData('mumbai', 'Mumbai', 'Arabian Sea', 19.0760, 72.8777, 28.2, 35.1, 5.4),
  goa: generateSiteData('goa', 'Goa', 'Arabian Sea', 15.2993, 74.1240, 28.9, 34.8, 5.8),
  mangalore: generateSiteData('mangalore', 'Mangalore', 'Arabian Sea', 12.9141, 74.8560, 29.3, 34.5, 6.0),
  surat: generateSiteData('surat', 'Surat', 'Gulf of Khambhat', 21.1702, 72.8311, 27.9, 35.5, 5.3),

  // East Coast
  chennai: generateSiteData('chennai', 'Chennai', 'Bay of Bengal', 13.0827, 80.2707, 29.5, 33.5, 5.9),
  visakhapatnam: generateSiteData('visakhapatnam', 'Visakhapatnam', 'Bay of Bengal', 17.6868, 83.2185, 29.8, 33.2, 6.1),
  paradip: generateSiteData('paradip', 'Paradip', 'Bay of Bengal', 20.2664, 86.6763, 29.6, 33.0, 6.2),
  haldia: generateSiteData('haldia', 'Haldia', 'Bay of Bengal', 22.0253, 88.0585, 29.1, 32.5, 6.0),

  // Island Territories
  port_blair: generateSiteData('port_blair', 'Port Blair', 'Andaman Sea', 11.6234, 92.7265, 29.1, 33.0, 6.3),
  kavaratti: generateSiteData('kavaratti', 'Kavaratti', 'Laccadive Sea', 10.5669, 72.6417, 29.5, 34.0, 6.5),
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

export const otolithData = generateOtolithData(40);

export const ednaData = [
  { id: 'EDNA001', sequenceId: 'MW134589.1', collectionDate: '2023-09-10', location: 'Arabian Sea', speciesDetected: 'Thunnus albacares', assayTarget: 'COI', ctValue: 22.5, confidence: 99.8 },
  { id: 'EDNA002', sequenceId: 'MW134590.1', collectionDate: '2023-09-11', location: 'Arabian Sea', speciesDetected: 'Sardinella longiceps', assayTarget: '12S', ctValue: 25.1, confidence: 99.5 },
  { id: 'EDNA003', sequenceId: 'AP012345.1', collectionDate: '2023-09-15', location: 'Bay of Bengal', speciesDetected: 'Rastrelliger kanagurta', assayTarget: 'COI', ctValue: 21.3, confidence: 99.9 },
  { id: 'EDNA004', sequenceId: 'GU543210.1', collectionDate: '2023-09-18', location: 'Laccadive Sea', speciesDetected: 'Lethrinus nebulosus', assayTarget: '16S', ctValue: 28.9, confidence: 98.2 },
  { id: 'EDNA005', sequenceId: 'JX123456.1', collectionDate: '2023-10-02', location: 'Andaman Sea', speciesDetected: 'Pampus argenteus', assayTarget: 'COI', ctValue: 24.6, confidence: 99.1 },
  { id: 'EDNA006', sequenceId: 'KY789012.1', collectionDate: '2023-10-05', location: 'Timor Sea', speciesDetected: 'Lates calcarifer', assayTarget: '12S', ctValue: 29.1, confidence: 97.5 },
  { id: 'EDNA007', sequenceId: 'MZ345678.1', collectionDate: '2023-10-12', location: 'Arafura Sea', speciesDetected: 'Epinephelus coioides', assayTarget: 'COI', ctValue: 26.3, confidence: 98.8 },
  { id: 'EDNA008', sequenceId: 'NC901234.1', collectionDate: '2023-10-20', location: 'Banda Sea', speciesDetected: 'Katsuwonus pelamis', assayTarget: '12S', ctValue: 19.8, confidence: 99.9 },
  { id: 'EDNA009', sequenceId: 'OM456789.1', collectionDate: '2023-11-01', location: 'Celebes Sea', speciesDetected: 'Decapterus russelli', assayTarget: 'COI', ctValue: 23.9, confidence: 99.6 },
  { id: 'EDNA010', sequenceId: 'PQ012345.1', collectionDate: '2023-11-10', location: 'Sulu Sea', speciesDetected: 'Stolephorus indicus', assayTarget: '16S', ctValue: 20.5, confidence: 99.7 },
  { id: 'EDNA011', sequenceId: 'OK548912.1', collectionDate: '2023-11-12', location: 'Arabian Sea', speciesDetected: 'Carcharhinus leucas', assayTarget: 'COI', ctValue: 31.2, confidence: 96.5 },
  { id: 'EDNA012', sequenceId: 'OK548913.1', collectionDate: '2023-11-15', location: 'Bay of Bengal', speciesDetected: 'Unidentified Bacterium', assayTarget: '16S', ctValue: 18.4, confidence: 92.1 },
  { id: 'EDNA013', sequenceId: 'OK548914.1', collectionDate: '2023-11-18', location: 'Laccadive Sea', speciesDetected: 'Pterois miles', assayTarget: 'COI', ctValue: 27.8, confidence: 99.4 },
  { id: 'EDNA014', sequenceId: 'OK548915.1', collectionDate: '2023-11-20', location: 'Arabian Sea', speciesDetected: 'Sardinella gibbosa', assayTarget: '12S', ctValue: 24.1, confidence: 98.9 },
  { id: 'EDNA015', sequenceId: 'OK548916.1', collectionDate: '2023-11-25', location: 'Bay of Bengal', speciesDetected: 'Acanthaster planci', assayTarget: 'COI', ctValue: 33.5, confidence: 95.0 },
  { id: 'EDNA016', sequenceId: 'OK548917.1', collectionDate: '2023-12-01', location: 'Maldives', speciesDetected: 'Holothuria atra', assayTarget: '16S', ctValue: 26.8, confidence: 98.5 },
  { id: 'EDNA017', sequenceId: 'OK548918.1', collectionDate: '2023-12-03', location: 'Sri Lanka Shelf', speciesDetected: 'Panulirus homarus', assayTarget: 'COI', ctValue: 30.1, confidence: 97.8 },
  { id: 'EDNA018', sequenceId: 'OK548919.1', collectionDate: '2023-12-05', location: 'Somali Coast', speciesDetected: 'Carcharhinus longimanus', assayTarget: '12S', ctValue: 32.4, confidence: 96.2 },
  { id: 'EDNA019', sequenceId: 'OK548920.1', collectionDate: '2023-12-10', location: 'Gulf of Mannar', speciesDetected: 'Dugong dugon', assayTarget: 'COI', ctValue: 34.0, confidence: 95.5 },
  { id: 'EDNA020', sequenceId: 'OK548921.1', collectionDate: '2023-12-12', location: 'Palk Bay', speciesDetected: 'Chelonia mydas', assayTarget: '16S', ctValue: 31.5, confidence: 97.1 },
  { id: 'EDNA021', sequenceId: 'OK548922.1', collectionDate: '2023-12-15', location: 'Arabian Sea', speciesDetected: 'Mobula birostris', assayTarget: 'COI', ctValue: 33.8, confidence: 95.8 },
  { id: 'EDNA022', sequenceId: 'OK548923.1', collectionDate: '2023-12-18', location: 'Laccadive Sea', speciesDetected: 'Rhincodon typus', assayTarget: '12S', ctValue: 35.1, confidence: 94.9 },
  { id: 'EDNA023', sequenceId: 'OK548924.1', collectionDate: '2023-12-20', location: 'Bay of Bengal', speciesDetected: 'Vibrio sp.', assayTarget: '16S', ctValue: 20.1, confidence: 99.0 },
  { id: 'EDNA024', sequenceId: 'OK548925.1', collectionDate: '2024-01-22', location: 'Andaman Sea', speciesDetected: 'Acropora millepora', assayTarget: 'COI', ctValue: 28.2, confidence: 98.3 },
  { id: 'EDNA025', sequenceId: 'OK548926.1', collectionDate: '2024-01-25', location: 'Arabian Sea', speciesDetected: 'Scomberomorus commerson', assayTarget: 'COI', ctValue: 23.4, confidence: 99.7 },
  { id: 'EDNA026', sequenceId: 'OK548927.1', collectionDate: '2024-02-02', location: 'Laccadive Sea', speciesDetected: 'Epinephelus fuscoguttatus', assayTarget: '12S', ctValue: 29.5, confidence: 97.9 },
  { id: 'EDNA027', sequenceId: 'OK548928.1', collectionDate: '2024-02-05', location: 'Bay of Bengal', speciesDetected: 'Portunus pelagicus', assayTarget: '16S', ctValue: 26.6, confidence: 98.7 },
  { id: 'EDNA028', sequenceId: 'OK548929.1', collectionDate: '2024-02-08', location: 'Arabian Sea', speciesDetected: 'Auxis thazard', assayTarget: 'COI', ctValue: 22.9, confidence: 99.8 },
  { id: 'EDNA029', sequenceId: 'OK548930.1', collectionDate: '2024-02-10', location: 'Maldives', speciesDetected: 'Pocillopora damicornis', assayTarget: 'COI', ctValue: 30.5, confidence: 97.2 },
  { id: 'EDNA030', sequenceId: 'OK548931.1', collectionDate: '2024-02-14', location: 'Sri Lanka Shelf', speciesDetected: 'Lutjanus gibbus', assayTarget: '12S', ctValue: 28.0, confidence: 98.4 },
  { id: 'EDNA031', sequenceId: 'OK548932.1', collectionDate: '2024-02-18', location: 'Somali Coast', speciesDetected: 'Unidentified Dinoflagellate', assayTarget: '18S', ctValue: 24.8, confidence: 93.4 },
  { id: 'EDNA032', sequenceId: 'OK548933.1', collectionDate: '2024-02-22', location: 'Gulf of Mannar', speciesDetected: 'Siganus javus', assayTarget: 'COI', ctValue: 27.1, confidence: 98.6 },
  { id: 'EDNA033', sequenceId: 'OK548934.1', collectionDate: '2024-02-25', location: 'Palk Bay', speciesDetected: 'Stichopus chloronotus', assayTarget: '16S', ctValue: 31.8, confidence: 96.8 },
  { id: 'EDNA034', sequenceId: 'OK548935.1', collectionDate: '2024-02-28', location: 'Arabian Sea', speciesDetected: 'Tursiops truncatus', assayTarget: '12S', ctValue: 34.5, confidence: 95.2 },
  { id: 'EDNA035', sequenceId: 'OK548936.1', collectionDate: '2024-03-01', location: 'Laccadive Sea', speciesDetected: 'Sardinella albella', assayTarget: 'COI', ctValue: 23.1, confidence: 99.7 },
  { id: 'EDNA036', sequenceId: 'OK548937.1', collectionDate: '2024-03-04', location: 'Bay of Bengal', speciesDetected: 'Megalops cyprinoides', assayTarget: '12S', ctValue: 30.8, confidence: 97.0 },
  { id: 'EDNA037', sequenceId: 'OK548938.1', collectionDate: '2024-03-07', location: 'Andaman Sea', speciesDetected: 'Unidentified Copepod', assayTarget: '18S', ctValue: 25.5, confidence: 94.1 },
  { id: 'EDNA038', sequenceId: 'OK548939.1', collectionDate: '2024-03-10', location: 'Arabian Sea', speciesDetected: 'Stenella longirostris', assayTarget: '12S', ctValue: 33.3, confidence: 96.1 },
  { id: 'EDNA039', sequenceId: 'OK548940.1', collectionDate: '2024-03-12', location: 'Maldives', speciesDetected: 'Amphiprion clarkii', assayTarget: 'COI', ctValue: 26.1, confidence: 99.0 },
  { id: 'EDNA040', sequenceId: 'OK548941.1', collectionDate: '2024-03-15', location: 'Sri Lanka Shelf', speciesDetected: 'Eretmochelys imbricata', assayTarget: 'COI', ctValue: 32.9, confidence: 96.3 },
  { id: 'EDNA041', sequenceId: 'OK548942.1', collectionDate: '2024-03-18', location: 'Somali Coast', speciesDetected: 'Thalassoma lunare', assayTarget: '12S', ctValue: 28.7, confidence: 98.1 },
  { id: 'EDNA042', sequenceId: 'OK548943.1', collectionDate: '2024-03-20', location: 'Gulf of Mannar', speciesDetected: 'Penaeus monodon', assayTarget: '16S', ctValue: 29.8, confidence: 97.6 },
  { id: 'EDNA043', sequenceId: 'OK548944.1', collectionDate: '2024-03-22', location: 'Palk Bay', speciesDetected: 'Ophiothrix (Ophiothrix) purpurea', assayTarget: 'COI', ctValue: 31.0, confidence: 96.9 },
  { id: 'EDNA044', sequenceId: 'OK548945.1', collectionDate: '2024-03-25', location: 'Arabian Sea', speciesDetected: 'Pseudomonas aeruginosa', assayTarget: '16S', ctValue: 21.7, confidence: 99.2 },
  { id: 'EDNA045', sequenceId: 'OK548946.1', collectionDate: '2024-03-28', location: 'Laccadive Sea', speciesDetected: 'Aurelia aurita', assayTarget: '18S', ctValue: 30.2, confidence: 97.4 },
  { id: 'EDNA046', sequenceId: 'OK548947.1', collectionDate: '2024-04-02', location: 'Bay of Bengal', speciesDetected: 'Gymnothorax javanicus', assayTarget: 'COI', ctValue: 32.1, confidence: 96.6 },
  { id: 'EDNA047', sequenceId: 'OK548948.1', collectionDate: '2024-04-05', location: 'Andaman Sea', speciesDetected: 'Tridacna gigas', assayTarget: '16S', ctValue: 33.0, confidence: 96.0 },
  { id: 'EDNA048', sequenceId: 'OK548949.1', collectionDate: '2024-04-08', location: 'Arabian Sea', speciesDetected: 'Arius thalassinus', assayTarget: '12S', ctValue: 27.5, confidence: 98.5 },
  { id: 'EDNA049', sequenceId: 'OK548950.1', collectionDate: '2024-04-10', location: 'Maldives', speciesDetected: 'Galeocerdo cuvier', assayTarget: 'COI', ctValue: 34.8, confidence: 95.1 },
  { id: 'EDNA050', sequenceId: 'OK548951.1', collectionDate: '2024-04-12', location: 'Sri Lanka Shelf', speciesDetected: 'Unidentified Diatom', assayTarget: '18S', ctValue: 23.8, confidence: 94.5 },
  { id: 'EDNA051', sequenceId: 'OK548952.1', collectionDate: '2024-04-15', location: 'Somali Coast', speciesDetected: 'Platax teira', assayTarget: 'COI', ctValue: 29.3, confidence: 98.0 },
];


export const acousticData = [
  { transectId: 'TR001', date: '2023-11-01T10:00:00Z', area: 'Area 5', frequency: '38 kHz', svMean: -65.2, biomassEst: 1200.5, targetSpecies: 'Sardine', depth: 50, nasc: 5000 },
  { transectId: 'TR002', date: '2023-11-01T11:00:00Z', area: 'Area 5', frequency: '120 kHz', svMean: -71.8, biomassEst: 850.2, targetSpecies: 'Anchovy', depth: 45, nasc: 3200 },
  { transectId: 'TR003', date: '2023-11-02T14:00:00Z', area: 'Area 6', frequency: '38 kHz', svMean: -68.1, biomassEst: 950.0, targetSpecies: 'Mackerel', depth: 70, nasc: 4100 },
  { transectId: 'TR004', date: '2023-11-02T15:30:00Z', area: 'Area 6', frequency: '200 kHz', svMean: -75.0, biomassEst: 450.7, targetSpecies: 'Krill', depth: 120, nasc: 1500 },
  { transectId: 'TR005', date: '2023-11-03T09:00:00Z', area: 'Area 7', frequency: '120 kHz', svMean: -70.5, biomassEst: 1100.8, targetSpecies: 'Sardine', depth: 60, nasc: 4800 },
  { transectId: 'TR006', date: '2023-11-03T10:00:00Z', area: 'Area 7', frequency: '38 kHz', svMean: -64.3, biomassEst: 1500.1, targetSpecies: 'Tuna', depth: 90, nasc: 6000 },
  { transectId: 'TR007', date: '2023-11-04T16:00:00Z', area: 'Area 8', frequency: '200 kHz', svMean: -78.2, biomassEst: 300.4, targetSpecies: 'Myctophids', depth: 250, nasc: 800 },
  { transectId: 'TR008', date: '2023-11-04T17:00:00Z', area: 'Area 8', frequency: '120 kHz', svMean: -72.1, biomassEst: 700.6, targetSpecies: 'Squid', depth: 150, nasc: 2800 },
  { transectId: 'TR009', date: '2023-11-05T11:00:00Z', area: 'Area 9', frequency: '38 kHz', svMean: -66.9, biomassEst: 1350.9, targetSpecies: 'Mackerel', depth: 80, nasc: 5500 },
  { transectId: 'TR010', date: '2023-11-05T12:00:00Z', area: 'Area 9', frequency: '120 kHz', svMean: -73.4, biomassEst: 650.3, targetSpecies: 'Anchovy', depth: 55, nasc: 2500 },
];

export const oceanHealthData = oceanHealthDataBySite.kochi;

// Cached data for when the live API fails
export const fallbackVesselData = [
  {"MMSI":419000001,"TIMESTAMP":"2024-05-23T10:00:00Z","LAT":10.1,"LON":76.1,"COURSE":180,"SPEED":8.5,"HEADING":182,"NAV_STATUS":"Under way","NAME":"MV Coastal Fisher","FLAG":"IN"},
  {"MMSI":419000002,"TIMESTAMP":"2024-05-23T10:01:00Z","LAT":9.95,"LON":76.2,"COURSE":270,"SPEED":12.1,"HEADING":270,"NAV_STATUS":"Under way","NAME":"Sagar Kanya","FLAG":"IN"},
  {"MMSI":374568000,"TIMESTAMP":"2024-05-23T10:02:00Z","LAT":10.05,"LON":76.0,"COURSE":90,"SPEED":15.3,"HEADING":90,"NAV_STATUS":"Under way","NAME":"MSC Chennai","FLAG":"PA"},
  {"MMSI":419000003,"TIMESTAMP":"2024-05-23T09:58:00Z","LAT":9.8,"LON":76.15,"COURSE":0,"SPEED":0.1,"HEADING":310,"NAV_STATUS":"At anchor","NAME":"Visakhapatnam Pride","FLAG":"IN"},
  {"MMSI":419000004,"TIMESTAMP":"2024-05-23T10:03:00Z","LAT":10.2,"LON":75.9,"COURSE":210,"SPEED":7.2,"HEADING":208,"NAV_STATUS":"Fishing","NAME":"Matsya Ganga","FLAG":"IN"},
  {"MMSI":563021300,"TIMESTAMP":"2024-05-23T09:59:00Z","LAT":9.7,"LON":75.8,"COURSE":45,"SPEED":18.0,"HEADING":43,"NAV_STATUS":"Under way","NAME":"Maersk Mumbai","FLAG":"SG"},
  {"MMSI":419000005,"TIMESTAMP":"2024-05-23T10:00:00Z","LAT":10.3,"LON":76.3,"COURSE":150,"SPEED":9.0,"HEADING":151,"NAV_STATUS":"Under way","NAME":"Cochin Queen","FLAG":"IN"},
  {"MMSI":419000006,"TIMESTAMP":"2024-05-23T10:02:00Z","LAT":9.9,"LON":75.95,"COURSE":330,"SPEED":11.5,"HEADING":328,"NAV_STATUS":"Under way","NAME":"Arabian Voyager","FLAG":"IN"}
];
