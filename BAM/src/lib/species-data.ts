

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
  imageUrl?: string;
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
    if (commonName.includes('Shark') || commonName.includes('Dugong') || commonName.includes('Whale') || commonName.includes('Marlin') || commonName.includes('Grouper')) {
        const rand = Math.random();
        if (rand < 0.1) return 'Critically Endangered';
        if (rand < 0.4) return 'Endangered';
        return 'Vulnerable';
    }
    if (commonName.includes('Turtle') || commonName.includes('Seal')) {
        return 'Endangered';
    }
    const rand = Math.random();
    if (rand < 0.01) return 'Endangered';
    if (rand < 0.10) return 'Vulnerable';
    if (rand < 0.35) return 'Near Threatened';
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
    // Fishes (~120)
    // Tunas, Mackerels & Pelagics
    { commonName: 'Yellowfin Tuna', scientificName: 'Thunnus albacares' },
    { commonName: 'Atlantic Bluefin Tuna', scientificName: 'Thunnus thynnus' },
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
    { commonName: 'Indo-Pacific Sailfish', scientificName: 'Istiophorus platypterus' },
    { commonName: 'Atlantic Blue Marlin', scientificName: 'Makaira nigricans' },
    { commonName: 'Swordfish', scientificName: 'Xiphias gladius' },

    // Herrings, Anchovies & Sardines
    { commonName: 'Atlantic Herring', scientificName: 'Clupea harengus' },
    { commonName: 'Pacific Sardine', scientificName: 'Sardinops sagax' },
    { commonName: 'European Pilchard', scientificName: 'Sardina pilchardus' },
    { commonName: 'European Anchovy', scientificName: 'Engraulis encrasicolus' },
    { commonName: 'Peruvian Anchoveta', scientificName: 'Engraulis ringens' },
    { commonName: 'Atlantic Thread Herring', scientificName: 'Opisthonema oglinum' },
    { commonName: 'Red-ear Sardine', scientificName: 'Harengula jaguana' },

    // Cods, Haddock, Pollocks
    { commonName: 'Atlantic Cod', scientificName: 'Gadus morhua' },
    { commonName: 'Pacific Cod', scientificName: 'Gadus macrocephalus' },
    { commonName: 'Haddock', scientificName: 'Melanogrammus aeglefinus' },
    { commonName: 'Saithe (Pollock)', scientificName: 'Pollachius virens' },
    { commonName: 'Pollack', scientificName: 'Pollachius pollachius' },
    { commonName: 'Alaska Pollock', scientificName: 'Theragra chalcogramma' },

    // Salmon & Trout
    { commonName: 'Atlantic Salmon', scientificName: 'Salmo salar' },
    { commonName: 'Rainbow Trout (Steelhead)', scientificName: 'Oncorhynchus mykiss' },
    { commonName: 'Chinook Salmon', scientificName: 'Oncorhynchus tshawytscha' },
    { commonName: 'Coho Salmon', scientificName: 'Oncorhynchus kisutch' },
    { commonName: 'Pink Salmon', scientificName: 'Oncorhynchus gorbuscha' },
    { commonName: 'Chum Salmon', scientificName: 'Oncorhynchus keta' },

    // Groupers & Snappers
    { commonName: 'Dusky Grouper', scientificName: 'Epinephelus marginatus' },
    { commonName: 'Goliath Grouper', scientificName: 'Epinephelus itajara' },
    { commonName: 'Northern Red Snapper', scientificName: 'Lutjanus campechanus' },
    { commonName: 'Mangrove Red Snapper', scientificName: 'Lutjanus argentimaculatus' },
    { commonName: 'Barramundi', scientificName: 'Lates calcarifer' },

    // Mullets, Barracudas, Others
    { commonName: 'Flathead Grey Mullet', scientificName: 'Mugil cephalus' },
    { commonName: 'Great Barracuda', scientificName: 'Sphyraena barracuda' },
    { commonName: 'Yellowmouth Barracuda', scientificName: 'Sphyraena viridensis' },
    { commonName: 'Milkfish', scientificName: 'Chanos chanos' },
    { commonName: 'Atlantic Horse Mackerel', scientificName: 'Trachurus trachurus' },
    { commonName: 'Yellowtail Kingfish', scientificName: 'Seriola lalandi' },
    { commonName: 'Cobia', scientificName: 'Rachycentron canadum' },
    { commonName: 'Bluefish', scientificName: 'Pomatomus saltatrix' },

    // Sharks & Rays
    { commonName: 'Great White Shark', scientificName: 'Carcharodon carcharias' },
    { commonName: 'Tiger Shark', scientificName: 'Galeocerdo cuvier' },
    { commonName: 'Blue Shark', scientificName: 'Prionace glauca' },
    { commonName: 'Blacktip Shark', scientificName: 'Carcharhinus limbatus' },
    { commonName: 'Bull Shark', scientificName: 'Carcharhinus leucas' },
    { commonName: 'Whale Shark', scientificName: 'Rhincodon typus' },
    { commonName: 'Common Thresher Shark', scientificName: 'Alopias vulpinus' },
    { commonName: 'Scalloped Hammerhead', scientificName: 'Sphyrna lewini' },
    { commonName: 'Common Stingray', scientificName: 'Dasyatis pastinaca' },
    { commonName: 'Giant Manta Ray', scientificName: 'Mobula birostris' },
    { commonName: 'Thornback Ray', scientificName: 'Raja clavata' },

    // Marine Mammals (~25)
    { commonName: 'Common Dolphin', scientificName: 'Delphinus delphis' },
    { commonName: 'Common Bottlenose Dolphin', scientificName: 'Tursiops truncatus' },
    { commonName: 'Pantropical Spotted Dolphin', scientificName: 'Stenella attenuata' },
    { commonName: 'Spinner Dolphin', scientificName: 'Stenella longirostris' },
    { commonName: 'Blue Whale', scientificName: 'Balaenoptera musculus' },
    { commonName: 'Fin Whale', scientificName: 'Balaenoptera physalus' },
    { commonName: 'Sei Whale', scientificName: 'Balaenoptera borealis' },
    { commonName: 'Minke Whale', scientificName: 'Balaenoptera acutorostrata' },
    { commonName: 'Humpback Whale', scientificName: 'Megaptera novaeangliae' },
    { commonName: 'Sperm Whale', scientificName: 'Physeter macrocephalus' },
    { commonName: 'Orca (Killer Whale)', scientificName: 'Orcinus orca' },
    { commonName: 'Long-finned Pilot Whale', scientificName: 'Globicephala melas' },
    { commonName: 'Pygmy Sperm Whale', scientificName: 'Kogia breviceps' },
    { commonName: 'Risso\'s Dolphin', scientificName: 'Grampus griseus' },
    { commonName: 'Cuvier\'s Beaked Whale', scientificName: 'Ziphius cavirostris' },
    { commonName: 'Dugong', scientificName: 'Dugong dugon' },
    { commonName: 'West Indian Manatee', scientificName: 'Trichechus manatus' },
    { commonName: 'Mediterranean Monk Seal', scientificName: 'Monachus monachus' },
    { commonName: 'Grey Seal', scientificName: 'Halichoerus grypus' },
    { commonName: 'Harbor Seal', scientificName: 'Phoca vitulina' },
    { commonName: 'Southern Elephant Seal', scientificName: 'Mirounga leonina' },
    { commonName: 'Walrus', scientificName: 'Odobenus rosmarus' },

    // Marine Reptiles (~10)
    { commonName: 'Green Sea Turtle', scientificName: 'Chelonia mydas' },
    { commonName: 'Hawksbill Sea Turtle', scientificName: 'Eretmochelys imbricata' },
    { commonName: 'Loggerhead Sea Turtle', scientificName: 'Caretta caretta' },
    { commonName: 'Leatherback Sea Turtle', scientificName: 'Dermochelys coriacea' },
    { commonName: 'Olive Ridley Sea Turtle', scientificName: 'Lepidochelys olivacea' },
    { commonName: 'Kemp\'s Ridley Sea Turtle', scientificName: 'Lepidochelys kempii' },
    { commonName: 'Flatback Sea Turtle', scientificName: 'Natator depressus' },
    { commonName: 'Olive Sea Snake', scientificName: 'Aipysurus laevis' },
    { commonName: 'Yellow-bellied Sea Snake', scientificName: 'Hydrophis platurus' },
    { commonName: 'Banded Sea Krait', scientificName: 'Laticauda colubrina' },

    // Crustaceans (~25)
    { commonName: 'American Lobster', scientificName: 'Homarus americanus' },
    { commonName: 'European Lobster', scientificName: 'Homarus gammarus' },
    { commonName: 'Caribbean Spiny Lobster', scientificName: 'Panulirus argus' },
    { commonName: 'Ornate Spiny Lobster', scientificName: 'Panulirus ornatus' },
    { commonName: 'Giant Tiger Prawn', scientificName: 'Penaeus monodon' },
    { commonName: 'Whiteleg Shrimp', scientificName: 'Litopenaeus vannamei' },
    { commonName: 'Flower Tail Prawn', scientificName: 'Metapenaeus dobsoni' },
    { commonName: 'Atlantic Blue Crab', scientificName: 'Callinectes sapidus' },
    { commonName: 'Blue Swimming Crab', scientificName: 'Portunus pelagicus' },
    { commonName: 'Edible Crab', scientificName: 'Cancer pagurus' },
    { commonName: 'Snow Crab', scientificName: 'Chionoecetes opilio' },
    { commonName: 'Red King Crab', scientificName: 'Paralithodes camtschaticus' },
    { commonName: 'Mud Crab', scientificName: 'Scylla serrata' },
    { commonName: 'Norway Lobster', scientificName: 'Nephrops norvegicus' },
    { commonName: 'Northern Shrimp', scientificName: 'Pandalus borealis' },

    // Mollusks (~25)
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

    // Echinoderms & Others (~15)
    { commonName: 'Purple Sea Urchin', scientificName: 'Paracentrotus lividus' },
    { commonName: 'Green Sea Urchin', scientificName: 'Strongylocentrotus droebachiensis' },
    { commonName: 'Edible Sea Cucumber', scientificName: 'Holothuria edulis' },
    { commonName: 'Sandfish Sea Cucumber', scientificName: 'Holothuria scabra' },
    { commonName: 'Greenfish Cucumber', scientificName: 'Stichopus chloronotus' },
    { commonName: 'Common Starfish', scientificName: 'Asterias rubens' },
    { commonName: 'Blue Sea Star', scientificName: 'Linckia laevigata' },

    // Corals (~15)
    { commonName: 'Staghorn Coral', scientificName: 'Acropora cervicornis' },
    { commonName: 'Elkhorn Coral', scientificName: 'Acropora palmata' },
    { commonName: 'Small Star Coral', scientificName: 'Acropora millepora' },
    { commonName: 'Cauliflower Coral', scientificName: 'Pocillopora damicornis' },
    { commonName: 'Rice Coral', scientificName: 'Montipora capitata' },
    { commonName: 'Lobe Coral', scientificName: 'Porites lobata' },
    { commonName: 'Mustard Hill Coral', scientificName: 'Porites astreoides' },
    { commonName: 'Brain Coral', scientificName: 'Diploria labyrinthiformis' },
    { commonName: 'Pineapple Coral', scientificName: 'Favia fragum' },
    { commonName: 'Mushroom Coral', scientificName: 'Fungia fungites' },

    // Marine Plants & Algae (~15)
    { commonName: 'Common Eelgrass', scientificName: 'Zostera marina' },
    { commonName: 'Dwarf Eelgrass', scientificName: 'Zostera noltii' },
    { commonName: 'Neptune Grass', scientificName: 'Posidonia oceanica' },
    { commonName: 'Oval Leaf Halophila', scientificName: 'Halophila ovalis' },
    { commonName: 'Needle Seagrass', scientificName: 'Halodule uninervis' },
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
        const name = species.commonName.toLowerCase();

        if (name.includes('whale') || name.includes('dugong') || name.includes('manatee')) {
            size = getRandomSize(2000, 40000);
        } else if (name.includes('shark')) {
            size = getRandomSize(100, 2000);
        } else if (name.includes('dolphin') || name.includes('porpoise') || name.includes('seal') || name.includes('walrus')) {
            size = getRandomSize(50, 500);
        } else if (name.includes('tuna') || name.includes('marlin') || name.includes('swordfish') || name.includes('grouper')) {
            size = getRandomSize(30, 300);
        } else if (name.includes('turtle')) {
            size = getRandomSize(50, 250);
        } else if (name.includes('cod') || name.includes('salmon') || name.includes('cobia')) {
            size = getRandomSize(5, 40);
        } else if (name.includes('sardine') || name.includes('anchovy') || name.includes('shrimp')) {
            size = getRandomSize(0.01, 0.1);
        } else if (name.includes('crab') || name.includes('lobster') || name.includes('octopus')) {
             size = getRandomSize(0.5, 5);
        } else if (name.includes('coral') || name.includes('algae') || name.includes('kelp') || name.includes('seagrass')) {
             size = getRandomSize(0.1, 1); // Representing biomass in a given area
        }
        else {
            size = getRandomSize(0.5, 10);
        }

        const speciesData: Species = {
            speciesId: `AQS-GL-${String(index + 1).padStart(4, '0')}`,
            commonName: species.commonName,
            scientificName: species.scientificName,
            dnaSequence: generateDnaSequence(),
            dnaSource: dnaSources[index % dnaSources.length],
            iucnStatus: getRandomStatus(species.commonName),
            preferredTempRangeC: getRandomRange(10, 25, 5, 10),
            preferredSalinityPSU: getRandomRange(28, 35, 4, 6),
            habitatDepthM: getRandomRange(2, 500, 50, 1000),
            distributionArea: 'Global',
            ...size,
        };

        if (species.scientificName === 'Gadus morhua') {
            speciesData.imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Gadus_morhua_Cod-2b-Atlanterhavsparken-Norway.JPG/960px-Gadus_morhua_Cod-2b-Atlanterhavsparken-Norway.JPG';
        }
         if (species.scientificName === 'Thunnus albacares') {
            speciesData.imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Thunnus_albacares.png';
        }
        
        return speciesData;
    });
}
