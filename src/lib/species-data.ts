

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
    if (commonName.includes('Shark') || commonName.includes('Marlin') || commonName.includes('Tuna') || commonName.includes('Whale')) {
        return iucnStatuses[Math.floor(Math.random() * 3) + 1]; // More likely to be threatened
    }
    if (commonName.includes('Seal') || commonName.includes('Turtle')) {
        return 'Vulnerable';
    }
     if (commonName.includes('Great White Shark') || commonName.includes('Goliath Grouper')) {
        return 'Vulnerable';
    }
    if (commonName.includes('Kemp’s Ridley Turtle') || commonName.includes('Staghorn Coral')) {
        return 'Critically Endangered';
    }
    const rand = Math.random();
    if (rand < 0.05) return 'Critically Endangered';
    if (rand < 0.15) return 'Endangered';
    if (rand < 0.30) return 'Vulnerable';
    if (rand < 0.50) return 'Near Threatened';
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
    // Fishes
    { commonName: 'Yellowfin Tuna', scientificName: 'Thunnus albacares' },
    { commonName: 'Bluefin Tuna', scientificName: 'Thunnus thynnus' },
    { commonName: 'Bigeye Tuna', scientificName: 'Thunnus obesus' },
    { commonName: 'Blackfin Tuna', scientificName: 'Thunnus atlanticus' },
    { commonName: 'Pacific Bluefin Tuna', scientificName: 'Thunnus orientalis' },
    { commonName: 'Skipjack Tuna', scientificName: 'Katsuwonus pelamis' },
    { commonName: 'Frigate Tuna', scientificName: 'Auxis thazard' },
    { commonName: 'Little Tunny', scientificName: 'Euthynnus alletteratus' },
    { commonName: 'Atlantic Mackerel', scientificName: 'Scomber scombrus' },
    { commonName: 'Chub Mackerel', scientificName: 'Scomber japonicus' },
    { commonName: 'Blue Mackerel', scientificName: 'Scomber australasicus' },
    { commonName: 'Indian Mackerel', scientificName: 'Rastrelliger kanagurta' },
    { commonName: 'Mahi-mahi', scientificName: 'Coryphaena hippurus' },
    { commonName: 'Sailfish', scientificName: 'Istiophorus platypterus' },
    { commonName: 'Blue Marlin', scientificName: 'Makaira nigricans' },
    { commonName: 'Swordfish', scientificName: 'Xiphias gladius' },
    { commonName: 'Atlantic Herring', scientificName: 'Clupea harengus' },
    { commonName: 'Pacific Sardine', scientificName: 'Sardinops sagax' },
    { commonName: 'European Pilchard', scientificName: 'Sardina pilchardus' },
    { commonName: 'European Anchovy', scientificName: 'Engraulis encrasicolus' },
    { commonName: 'Anchoveta', scientificName: 'Engraulis ringens' },
    { commonName: 'Atlantic Thread Herring', scientificName: 'Opisthonema oglinum' },
    { commonName: 'Scaled Sardine', scientificName: 'Harengula jaguana' },
    { commonName: 'Atlantic Cod', scientificName: 'Gadus morhua' },
    { commonName: 'Pacific Cod', scientificName: 'Gadus macrocephalus' },
    { commonName: 'Haddock', scientificName: 'Melanogrammus aeglefinus' },
    { commonName: 'Saithe', scientificName: 'Pollachius virens' },
    { commonName: 'Pollack', scientificName: 'Pollachius pollachius' },
    { commonName: 'Alaska Pollock', scientificName: 'Theragra chalcogramma' },
    { commonName: 'Atlantic Salmon', scientificName: 'Salmo salar' },
    { commonName: 'Rainbow Trout', scientificName: 'Oncorhynchus mykiss' },
    { commonName: 'Chinook Salmon', scientificName: 'Oncorhynchus tshawytscha' },
    { commonName: 'Coho Salmon', scientificName: 'Oncorhynchus kisutch' },
    { commonName: 'Pink Salmon', scientificName: 'Oncorhynchus gorbuscha' },
    { commonName: 'Chum Salmon', scientificName: 'Oncorhynchus keta' },
    { commonName: 'Dusky Grouper', scientificName: 'Epinephelus marginatus' },
    { commonName: 'Goliath Grouper', scientificName: 'Epinephelus itajara' },
    { commonName: 'Red Snapper', scientificName: 'Lutjanus campechanus' },
    { commonName: 'Mangrove Red Snapper', scientificName: 'Lutjanus argentimaculatus' },
    { commonName: 'Barramundi', scientificName: 'Lates calcarifer' },
    { commonName: 'Flathead Mullet', scientificName: 'Mugil cephalus' },
    { commonName: 'Great Barracuda', scientificName: 'Sphyraena barracuda' },
    { commonName: 'Yellowmouth Barracuda', scientificName: 'Sphyraena viridensis' },
    { commonName: 'Milkfish', scientificName: 'Chanos chanos' },
    { commonName: 'Atlantic Horse Mackerel', scientificName: 'Trachurus trachurus' },
    { commonName: 'Yellowtail Kingfish', scientificName: 'Seriola lalandi' },
    { commonName: 'Cobia', scientificName: 'Rachycentron canadum' },
    { commonName: 'Bluefish', scientificName: 'Pomatomus saltatrix' },
    { commonName: 'Great White Shark', scientificName: 'Carcharodon carcharias' },
    { commonName: 'Tiger Shark', scientificName: 'Galeocerdo cuvier' },
    { commonName: 'Blue Shark', scientificName: 'Prionace glauca' },
    { commonName: 'Blacktip Shark', scientificName: 'Carcharhinus limbatus' },
    { commonName: 'Bull Shark', scientificName: 'Carcharhinus leucas' },
    { commonName: 'Whale Shark', scientificName: 'Rhincodon typus' },
    { commonName: 'Thresher Shark', scientificName: 'Alopias vulpinus' },
    { commonName: 'Scalloped Hammerhead', scientificName: 'Sphyrna lewini' },
    { commonName: 'Common Stingray', scientificName: 'Dasyatis pastinaca' },
    { commonName: 'Giant Manta Ray', scientificName: 'Mobula birostris' },
    { commonName: 'Thornback Ray', scientificName: 'Raja clavata' },
    // Marine Mammals
    { commonName: 'Common Dolphin', scientificName: 'Delphinus delphis' },
    { commonName: 'Bottlenose Dolphin', scientificName: 'Tursiops truncatus' },
    { commonName: 'Spotted Dolphin', scientificName: 'Stenella attenuata' },
    { commonName: 'Spinner Dolphin', scientificName: 'Stenella longirostris' },
    { commonName: 'Blue Whale', scientificName: 'Balaenoptera musculus' },
    { commonName: 'Fin Whale', scientificName: 'Balaenoptera physalus' },
    { commonName: 'Sei Whale', scientificName: 'Balaenoptera borealis' },
    { commonName: 'Minke Whale', scientificName: 'Balaenoptera acutorostrata' },
    { commonName: 'Humpback Whale', scientificName: 'Megaptera novaeangliae' },
    { commonName: 'Sperm Whale', scientificName: 'Physeter macrocephalus' },
    { commonName: 'Orca', scientificName: 'Orcinus orca' },
    { commonName: 'Long-finned Pilot Whale', scientificName: 'Globicephala melas' },
    { commonName: 'Pygmy Sperm Whale', scientificName: 'Kogia breviceps' },
    { commonName: 'Risso’s Dolphin', scientificName: 'Grampus griseus' },
    { commonName: 'Cuvier’s Beaked Whale', scientificName: 'Ziphius cavirostris' },
    { commonName: 'Dugong', scientificName: 'Dugong dugon' },
    { commonName: 'Manatee', scientificName: 'Trichechus manatus' },
    { commonName: 'Mediterranean Monk Seal', scientificName: 'Monachus monachus' },
    { commonName: 'Grey Seal', scientificName: 'Halichoerus grypus' },
    { commonName: 'Harbor Seal', scientificName: 'Phoca vitulina' },
    { commonName: 'Southern Elephant Seal', scientificName: 'Mirounga leonina' },
    { commonName: 'Walrus', scientificName: 'Odobenus rosmarus' },
    // Marine Reptiles
    { commonName: 'Green Sea Turtle', scientificName: 'Chelonia mydas' },
    { commonName: 'Hawksbill Sea Turtle', scientificName: 'Eretmochelys imbricata' },
    { commonName: 'Loggerhead Sea Turtle', scientificName: 'Caretta caretta' },
    { commonName: 'Leatherback Sea Turtle', scientificName: 'Dermochelys coriacea' },
    { commonName: 'Olive Ridley Sea Turtle', scientificName: 'Lepidochelys olivacea' },
    { commonName: 'Kemp’s Ridley Turtle', scientificName: 'Lepidochelys kempii' },
    { commonName: 'Flatback Turtle', scientificName: 'Natator depressus' },
    { commonName: 'Olive Sea Snake', scientificName: 'Aipysurus laevis' },
    { commonName: 'Yellow-bellied Sea Snake', scientificName: 'Hydrophis platurus' },
    { commonName: 'Banded Sea Krait', scientificName: 'Laticauda colubrina' },
    // Crustaceans
    { commonName: 'American Lobster', scientificName: 'Homarus americanus' },
    { commonName: 'European Lobster', scientificName: 'Homarus gammarus' },
    { commonName: 'Caribbean Spiny Lobster', scientificName: 'Panulirus argus' },
    { commonName: 'Ornate Spiny Lobster', scientificName: 'Panulirus ornatus' },
    { commonName: 'Giant Tiger Prawn', scientificName: 'Penaeus monodon' },
    { commonName: 'Whiteleg Shrimp', scientificName: 'Litopenaeus vannamei' },
    { commonName: 'Indian Prawn', scientificName: 'Metapenaeus dobsoni' },
    { commonName: 'Blue Crab', scientificName: 'Callinectes sapidus' },
    { commonName: 'Flower Crab', scientificName: 'Portunus pelagicus' },
    { commonName: 'Edible Crab', scientificName: 'Cancer pagurus' },
    { commonName: 'Snow Crab', scientificName: 'Chionoecetes opilio' },
    { commonName: 'Red King Crab', scientificName: 'Paralithodes camtschaticus' },
    { commonName: 'Mud Crab', scientificName: 'Scylla serrata' },
    { commonName: 'Norway Lobster', scientificName: 'Nephrops norvegicus' },
    { commonName: 'Northern Shrimp', scientificName: 'Pandalus borealis' },
    // Mollusks
    { commonName: 'Common Octopus', scientificName: 'Octopus vulgaris' },
    { commonName: 'Day Octopus', scientificName: 'Octopus cyanea' },
    { commonName: 'Giant Pacific Octopus', scientificName: 'Enteroctopus dofleini' },
    { commonName: 'Common Cuttlefish', scientificName: 'Sepia officinalis' },
    { commonName: 'Bigfin Reef Squid', scientificName: 'Sepioteuthis lessoniana' },
    { commonName: 'Humboldt Squid', scientificName: 'Dosidicus gigas' },
    { commonName: 'European Squid', scientificName: 'Loligo vulgaris' },
    { commonName: 'Blue Mussel', scientificName: 'Mytilus edulis' },
    { commonName: 'Mediterranean Mussel', scientificName: 'Mytilus galloprovincialis' },
    { commonName: 'Pacific Oyster', scientificName: 'Crassostrea gigas' },
    { commonName: 'Eastern Oyster', scientificName: 'Crassostrea virginica' },
    { commonName: 'European Flat Oyster', scientificName: 'Ostrea edulis' },
    { commonName: 'Blacklip Abalone', scientificName: 'Haliotis rubra' },
    { commonName: 'Japanese Abalone', scientificName: 'Haliotis discus' },
    { commonName: 'South Sea Pearl Oyster', scientificName: 'Pinctada maxima' },
    { commonName: 'Black-lip Pearl Oyster', scientificName: 'Pinctada margaritifera' },
    { commonName: 'Green Turban Snail', scientificName: 'Turbo marmoratus' },
    // Echinoderms & Others
    { commonName: 'Purple Sea Urchin', scientificName: 'Paracentrotus lividus' },
    { commonName: 'Green Sea Urchin', scientificName: 'Strongylocentrotus droebachiensis' },
    { commonName: 'Edible Sea Cucumber', scientificName: 'Holothuria edulis' },
    { commonName: 'Sandfish Sea Cucumber', scientificName: 'Holothuria scabra' },
    { commonName: 'Greenfish Cucumber', scientificName: 'Stichopus chloronotus' },
    { commonName: 'Common Starfish', scientificName: 'Asterias rubens' },
    { commonName: 'Blue Sea Star', scientificName: 'Linckia laevigata' },
    // Corals
    { commonName: 'Staghorn Coral', scientificName: 'Acropora cervicornis' },
    { commonName: 'Elkhorn Coral', scientificName: 'Acropora palmata' },
    { commonName: 'Small-polyped Staghorn Coral', scientificName: 'Acropora millepora' },
    { commonName: 'Cauliflower Coral', scientificName: 'Pocillopora damicornis' },
    { commonName: 'Rice Coral', scientificName: 'Montipora capitata' },
    { commonName: 'Lobe Coral', scientificName: 'Porites lobata' },
    { commonName: 'Mustard Hill Coral', scientificName: 'Porites astreoides' },
    { commonName: 'Brain Coral', scientificName: 'Diploria labyrinthiformis' },
    { commonName: 'Golfball Coral', scientificName: 'Favia fragum' },
    { commonName: 'Mushroom Coral', scientificName: 'Fungia fungites' },
    // Marine Plants & Algae
    { commonName: 'Common Eelgrass', scientificName: 'Zostera marina' },
    { commonName: 'Dwarf Eelgrass', scientificName: 'Zostera noltii' },
    { commonName: 'Neptune Grass', scientificName: 'Posidonia oceanica' },
    { commonName: 'Spoon Seagrass', scientificName: 'Halophila ovalis' },
    { commonName: 'Slender Seagrass', scientificName: 'Halodule uninervis' },
    { commonName: 'Giant Kelp', scientificName: 'Macrocystis pyrifera' },
    { commonName: 'Oarweed', scientificName: 'Laminaria digitata' },
    { commonName: 'Sugar Kelp', scientificName: 'Saccharina latissima' },
    { commonName: 'Wireweed', scientificName: 'Sargassum muticum' },
    { commonName: 'Floating Sargassum', scientificName: 'Sargassum natans' },
    { commonName: 'Sea Lettuce', scientificName: 'Ulva lactuca' },
    { commonName: 'Rigid Sea Lettuce', scientificName: 'Ulva rigida' },
    { commonName: 'Red Algae', scientificName: 'Gracilaria verrucosa' },
    { commonName: 'Japanese Agar', scientificName: 'Gelidium amansii' },
    { commonName: 'Spiny Red Algae', scientificName: 'Hypnea musciformis' },
];

export const generateSpeciesData = () => {
    return newSpeciesList.map((species, index) => {
        let size = { avgSizeKg: 1, maxSizeKg: 2 };
        if (species.commonName.includes('Whale') || species.commonName.includes('Shark')) {
            size = getRandomSize(500, 10000);
        } else if (species.commonName.includes('Dolphin') || species.commonName.includes('Seal') || species.commonName.includes('Marlin')) {
            size = getRandomSize(100, 400);
        } else if (species.commonName.includes('Tuna') || species.commonName.includes('Cod') || species.commonName.includes('Grouper')) {
            size = getRandomSize(10, 50);
        } else if (species.commonName.includes('Sardine') || species.commonName.includes('Anchovy') || species.commonName.includes('Shrimp')) {
            size = getRandomSize(0.01, 0.1);
        } else {
            size = getRandomSize(0.5, 5);
        }

        return {
            speciesId: `FSP-${String(index + 1).padStart(4, '0')}`,
            commonName: species.commonName,
            scientificName: species.scientificName,
            dnaSequence: generateDnaSequence(),
            dnaSource: dnaSources[index % dnaSources.length],
            iucnStatus: getRandomStatus(species.commonName),
            preferredTempRangeC: getRandomRange(5, 25, 5, 15),
            preferredSalinityPSU: getRandomRange(28, 34, 4, 6),
            habitatDepthM: getRandomRange(10, 200, 50, 500),
            distributionArea: 'Global Oceans',
            ...size,
        };
    });
}
