export const oceanHealthData = [
  { month: 'Jan', temperature: 22.1, salinity: 34.2, oxygen: 5.8 },
  { month: 'Feb', temperature: 22.5, salinity: 34.1, oxygen: 5.9 },
  { month: 'Mar', temperature: 23.2, salinity: 34.3, oxygen: 5.7 },
  { month: 'Apr', temperature: 24.0, salinity: 34.5, oxygen: 5.6 },
  { month: 'May', temperature: 25.1, salinity: 34.8, oxygen: 5.5 },
  { month: 'Jun', temperature: 26.3, salinity: 35.1, oxygen: 5.4 },
];

export const oceanHealthConfig = {
  temperature: { label: 'Temperature (°C)', color: 'hsl(var(--chart-1))' },
  salinity: { label: 'Salinity (PSU)', color: 'hsl(var(--chart-2))' },
  oxygen: { label: 'Oxygen (ml/L)', color: 'hsl(var(--chart-3))' },
};

export const speciesSightingsData = [
    { name: 'Mackerel', value: 340, fill: 'hsl(var(--chart-1))' },
    { name: 'Sardine', value: 275, fill: 'hsl(var(--chart-2))' },
    { name: 'Tuna', value: 190, fill: 'hsl(var(--chart-3))' },
    { name: 'Hake', value: 220, fill: 'hsl(var(--chart-4))' },
    { name: 'Snapper', value: 150, fill: 'hsl(var(--chart-5))' },
];

export const taxonomyData = [
  { id: 'TX001', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Scombriformes', family: 'Scombridae', genus: 'Scomber', species: 'S. scombrus' },
  { id: 'TX002', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Clupeiformes', family: 'Clupeidae', genus: 'Sardina', species: 'S. pilchardus' },
  { id: 'TX003', kingdom: 'Animalia', phylum: 'Chordata', class: 'Actinopterygii', order: 'Scombriformes', family: 'Scombridae', genus: 'Thunnus', species: 'T. thynnus' },
  { id: 'TX004', kingdom: 'Animalia', phylum: 'Mollusca', class: 'Cephalopoda', order: 'Teuthida', family: 'Loliginidae', genus: 'Loligo', species: 'L. vulgaris' },
  { id: 'TX005', kingdom: 'Animalia', phylum: 'Arthropoda', class: 'Malacostraca', order: 'Decapoda', family: 'Nephropidae', genus: 'Homarus', species: 'H. gammarus' },
];

export const otolithData = [
  { id: 'OT001', species: 'Gadus morhua', collectionDate: '2023-05-12', location: 'North Sea', imageId: 'otolith1' },
  { id: 'OT002', species: 'Salmo salar', collectionDate: '2023-06-21', location: 'Baltic Sea', imageId: 'otolith2' },
  { id: 'OT003', species: 'Pleuronectes platessa', collectionDate: '2023-07-02', location: 'English Channel', imageId: 'otolith3' },
  { id: 'OT004', species: 'Merluccius merluccius', collectionDate: '2023-08-15', location: 'Bay of Biscay', imageId: 'otolith4' },
];

export const ednaData = [
  { id: 'EDNA001', sequenceId: 'KJ654321', collectionDate: '2023-09-10', location: 'Arabian Sea', speciesDetected: 'Thunnus albacares' },
  { id: 'EDNA002', sequenceId: 'MN987654', collectionDate: '2023-09-11', location: 'Arabian Sea', speciesDetected: 'Sardinella longiceps' },
  { id: 'EDNA003', sequenceId: 'AP012345', collectionDate: '2023-09-15', location: 'Bay of Bengal', speciesDetected: 'Rastrelliger kanagurta' },
  { id: 'EDNA004', sequenceId: 'GU543210', collectionDate: '2023-09-18', location: 'Laccadive Sea', speciesDetected: 'Lethrinus nebulosus' },
];
