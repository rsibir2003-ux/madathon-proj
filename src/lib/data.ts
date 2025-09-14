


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
