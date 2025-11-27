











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
const otolithLocations = ['North Sea', 'Baltic Sea', 'English Channel', 'Bay of Biscay', 'Celtic Sea', 'Mediterranean Sea', 'Adriatic Sea', 'Alboran Sea', 'Irish Sea', 'Black Sea'];
const otolithSpecies = ['Gadus morhua', 'Salmo salar', 'Pleuronectes platessa', 'Merluccius merluccius', 'Scomber scombrus', 'Thunnus thynnus', 'Engraulis encrasicolus', 'Sardina pilchardus', 'Lophius piscatorius', 'Dicentrarchus labrax'];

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
      species: otolithSpecies[i % otolithSpecies.length],
      collectionDate: collectionDate.toLocaleDateString('en-CA'),
      location: otolithLocations[i % otolithLocations.length],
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
  thiruvananthapuram: generateSiteData('thiruvananthapuram', 'Thiruvananthapuram', 'Laccadive Sea', 8.5241, 76.9366, 28.5, 34.2, 5.6),
  kollam: generateSiteData('kollam', 'Kollam', 'Laccadive Sea', 8.8932, 76.6141, 28.7, 34.1, 5.7),
  alappuzha: generateSiteData('alappuzha', 'Alappuzha', 'Laccadive Sea', 9.4981, 76.3388, 28.8, 34.0, 5.8),
  kochi: generateSiteData('kochi', 'Kochi (Ernakulam)', 'Laccadive Sea', 9.9312, 76.2673, 29.0, 33.9, 5.9),
  kozhikode: generateSiteData('kozhikode', 'Kozhikode', 'Laccadive Sea', 11.2588, 75.7804, 29.2, 33.8, 6.0),
  kannur: generateSiteData('kannur', 'Kannur', 'Laccadive Sea', 11.8745, 75.3704, 29.3, 33.7, 6.1),
  kasaragod: generateSiteData('kasaragod', 'Kasaragod', 'Laccadive Sea', 12.5089, 74.9803, 29.4, 33.6, 6.2),
  mumbai: generateSiteData('mumbai', 'Mumbai', 'Arabian Sea', 19.0760, 72.8777, 28.2, 35.1, 5.4),
  goa: generateSiteData('goa', 'Goa', 'Arabian Sea', 15.2993, 74.1240, 28.9, 34.8, 5.8),
  mangalore: generateSiteData('mangalore', 'Mangalore', 'Arabian Sea', 12.9141, 74.8560, 29.3, 34.5, 6.0),
  surat: generateSiteData('surat', 'Surat', 'Gulf of Khambhat', 21.1702, 72.8311, 27.9, 35.5, 5.3),
  chennai: generateSiteData('chennai', 'Chennai', 'Bay of Bengal', 13.0827, 80.2707, 29.5, 33.5, 5.9),
  visakhapatnam: generateSiteData('visakhapatnam', 'Visakhapatnam', 'Bay of Bengal', 17.6868, 83.2185, 29.8, 33.2, 6.1),
  paradip: generateSiteData('paradip', 'Paradip', 'Bay of Bengal', 20.2664, 86.6763, 29.6, 33.0, 6.2),
  haldia: generateSiteData('haldia', 'Haldia', 'Bay of Bengal', 22.0253, 88.0585, 29.1, 32.5, 6.0),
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

const ednaSpecies = ['Thunnus albacares', 'Sardinella longiceps', 'Rastrelliger kanagurta', 'Lethrinus nebulosus', 'Pampus argenteus', 'Lates calcarifer', 'Epinephelus coioides', 'Katsuwonus pelamis', 'Carcharhinus leucas', 'Pterois miles', 'Dugong dugon', 'Chelonia mydas', 'Vibrio sp.', 'Unidentified Dinoflagellate'];
const ednaLocations = ['Arabian Sea', 'Bay of Bengal', 'Laccadive Sea', 'Andaman Sea', 'Maldives', 'Somali Coast', 'Gulf of Mannar', 'Palk Bay', 'Sri Lanka Shelf'];
const assayTargets = ['COI', '12S', '16S', '18S'];

const generateEdnaData = (count: number) => {
  const data = [];
  for (let i = 0; i < count; i++) {
    const species = ednaSpecies[i % ednaSpecies.length];
    const isKnownSpecies = !species.toLowerCase().includes('unidentified');
    const confidence = isKnownSpecies ? parseFloat((97 + Math.random() * 2.9).toFixed(1)) : parseFloat((90 + Math.random() * 5).toFixed(1));
    const ctValue = parseFloat((20 + Math.random() * 15).toFixed(1));
    const collectionDate = new Date(2023, 0, 1);
    collectionDate.setDate(collectionDate.getDate() + Math.floor(Math.random() * 450));
    const sequenceId = `${['MW', 'AP', 'GU', 'JX', 'KY', 'MZ', 'NC', 'OK'][i % 8]}${Math.floor(100000 + Math.random() * 900000)}.1`;

    data.push({
      id: `EDNA${String(i + 1).padStart(3, '0')}`,
      sequenceId: sequenceId,
      collectionDate: collectionDate.toLocaleDateString('en-CA'),
      location: ednaLocations[i % ednaLocations.length],
      speciesDetected: species,
      assayTarget: assayTargets[i % assayTargets.length],
      ctValue: ctValue,
      confidence: confidence,
    });
  }
  return data;
};


export const ednaData = generateEdnaData(200);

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
