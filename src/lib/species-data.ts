

export type Species = {
  speciesId: string;
  commonName: string;
  scientificName: string;
  dnaSequence: string;
  dnaSource: string;
  iucnStatus: string;
  preferredTempRangeC: [number, number];
  preferredSalinityPSU: [number, number];
  habitatDepthM: [number, number];
  distributionArea: string;
  avgSizeKg: number;
  maxSizeKg: number;
};

const iucnStatuses = ['Least Concern', 'Near Threatened', 'Vulnerable', 'Endangered', 'Critically Endangered'];
const dnaSources = ['NCBI GenBank', 'BOLD Systems', 'SYNTH'];

const generateDnaSequence = (length = 400) => {
    const chars = 'ACGT';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

const getRandomStatus = (commonName: string) => {
    if (commonName.includes('Shark') || commonName.includes('Dugong') || commonName.includes('Whale')) {
        return 'Vulnerable';
    }
    if (commonName.includes('Turtle')) {
        return 'Endangered';
    }
     if (commonName.includes('Goliath Grouper')) {
        return 'Vulnerable';
    }
    const rand = Math.random();
    if (rand < 0.02) return 'Endangered';
    if (rand < 0.15) return 'Vulnerable';
    if (rand < 0.40) return 'Near Threatened';
    return 'Least Concern';
}

const getRandomRange = (minStart: number, maxStart: number, minWidth: number, maxWidth: number): [number, number] => {
    const start = minStart + Math.random() * (maxStart - minStart);
    const width = minWidth + Math.random() * (maxWidth - minWidth);
    return [Math.round(start), Math.round(start + width)];
};

const getRandomSize = (avgMin: number, avgMax: number) => {
    const avg = avgMin + Math.random() * (avgMax-avgMin);
    const max = avg * (1.5 + Math.random() * 2);
    return { avgSizeKg: parseFloat(avg.toFixed(2)), maxSizeKg: parseFloat(max.toFixed(2)) }
}

export const newSpeciesList = [
    // Key Commercial Fish of Kerala
    { commonName: 'Indian Oil Sardine', scientificName: 'Sardinella longiceps' },
    { commonName: 'Indian Mackerel', scientificName: 'Rastrelliger kanagurta' },
    { commonName: 'Malabar Trevally', scientificName: 'Carangoides malabaricus' },
    { commonName: 'Silver Pomfret', scientificName: 'Pampus argenteus' },
    { commonName: 'Black Pomfret', scientificName: 'Parastromateus niger' },
    { commonName: 'King Mackerel (Seer Fish)', scientificName: 'Scomberomorus commerson' },
    { commonName: 'Yellowfin Tuna', scientificName: 'Thunnus albacares' },
    { commonName: 'Skipjack Tuna', scientificName: 'Katsuwonus pelamis' },
    { commonName: 'Lesser Sardine', scientificName: 'Sardinella gibbosa' },
    { commonName: 'Indian Anchovy', scientificName: 'Stolephorus indicus' },
    { commonName: 'Ribbonfish', scientificName: 'Trichiurus lepturus' },
    { commonName: 'Jewfish (Croaker)', scientificName: 'Otolithes ruber' },
    { commonName: 'Threadfin Bream', scientificName: 'Nemipterus japonicus' },
    { commonName: 'Indian Catfish', scientificName: 'Arius jella' },
    { commonName: 'Malabar Sole', scientificName: 'Cynoglossus semifasciatus' },
    { commonName: 'Orange-spotted Grouper', scientificName: 'Epinephelus coioides' },
    { commonName: 'John\'s Snapper', scientificName: 'Lutjanus johnii' },
    { commonName: 'Pearl Spot (Karimeen)', scientificName: 'Etroplus suratensis' },

    // Other notable fish
    { commonName: 'Parrotfish', scientificName: 'Scarus ghobban' },
    { commonName: 'Butterflyfish', scientificName: 'Chaetodon collare' },
    { commonName: 'Whale Shark', scientificName: 'Rhincodon typus' },
    { commonName: 'Bull Shark', scientificName: 'Carcharhinus leucas' },
    { commonName: 'Great Barracuda', scientificName: 'Sphyraena barracuda' },
    { commonName: 'Milkfish', scientificName: 'Chanos chanos' },
    { commonName: 'Cobia', scientificName: 'Rachycentron canadum' },

    // Marine Mammals of Kerala Coast
    { commonName: 'Indo-Pacific Humpback Dolphin', scientificName: 'Sousa chinensis' },
    { commonName: 'Spinner Dolphin', scientificName: 'Stenella longirostris' },
    { commonName: 'Bottlenose Dolphin', scientificName: 'Tursiops truncatus' },
    { commonName: 'Finless Porpoise', scientificName: 'Neophocaena phocaenoides' },
    { commonName: 'Blue Whale', scientificName: 'Balaenoptera musculus' },
    { commonName: 'Dugong', scientificName: 'Dugong dugon' },

    // Marine Reptiles
    { commonName: 'Olive Ridley Sea Turtle', scientificName: 'Lepidochelys olivacea' },
    { commonName: 'Green Sea Turtle', scientificName: 'Chelonia mydas' },
    { commonName: 'Hawksbill Sea Turtle', scientificName: 'Eretmochelys imbricata' },
    { commonName: 'Yellow-bellied Sea Snake', scientificName: 'Hydrophis platurus' },
    { commonName: 'Banded Sea Krait', scientificName: 'Laticauda colubrina' },

    // Crustaceans
    { commonName: 'Indian White Prawn', scientificName: 'Penaeus indicus' },
    { commonName: 'Giant Tiger Prawn', scientificName: 'Penaeus monodon' },
    { commonName: 'Flower Tail Prawn', scientificName: 'Metapenaeus dobsoni' },
    { commonName: 'Blue Swimming Crab', scientificName: 'Portunus pelagicus' },
    { commonName: 'Mud Crab', scientificName: 'Scylla serrata' },
    { commonName: 'Spiny Lobster', scientificName: 'Panulirus homarus' },

    // Mollusks
    { commonName: 'Indian Squid', scientificName: 'Uroteuthis duvaucelii' },
    { commonName: 'Pharaoh Cuttlefish', scientificName: 'Sepia pharaonis' },
    { commonName: 'Asian Green Mussel', scientificName: 'Perna viridis' },
    { commonName: 'Indian Oyster', scientificName: 'Crassostrea madrasensis' },
];


export const generateSpeciesData = () => {
    return newSpeciesList.map((species, index) => {
        let size = { avgSizeKg: 1, maxSizeKg: 2 };
        if (species.commonName.includes('Whale') || species.commonName.includes('Shark') || species.commonName.includes('Dugong')) {
            size = getRandomSize(500, 8000);
        } else if (species.commonName.includes('Dolphin') || species.commonName.includes('Porpoise') || species.commonName.includes('Tuna')) {
            size = getRandomSize(50, 200);
        } else if (species.commonName.includes('Turtle') || species.commonName.includes('Cobia') || species.commonName.includes('Seer Fish')) {
            size = getRandomSize(20, 80);
        } else if (species.commonName.includes('Sardine') || species.commonName.includes('Anchovy') || species.commonName.includes('Prawn')) {
            size = getRandomSize(0.02, 0.15);
        } else if (species.commonName.includes('Crab') || species.commonName.includes('Lobster')) {
             size = getRandomSize(0.5, 2);
        }
        else {
            size = getRandomSize(0.5, 5);
        }

        return {
            speciesId: `AQS-KL-${String(index + 1).padStart(4, '0')}`,
            commonName: species.commonName,
            scientificName: species.scientificName,
            dnaSequence: generateDnaSequence(),
            dnaSource: dnaSources[index % dnaSources.length],
            iucnStatus: getRandomStatus(species.commonName),
            preferredTempRangeC: getRandomRange(24, 28, 4, 6), // Tropical waters
            preferredSalinityPSU: getRandomRange(30, 34, 3, 5), // Arabian Sea salinity
            habitatDepthM: getRandomRange(5, 100, 30, 200),
            distributionArea: 'Indian Ocean, Arabian Sea',
            ...size,
        };
    });
}
