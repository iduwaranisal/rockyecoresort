/**
 * Distances and travel times from the resort.
 * Source: the owner's project report (pages 1 and 2), copied as written.
 * Report distances are straight-line ("air") distances, so road journeys take longer. Travel times are as the report gives them.
 */

export interface Highlight {
  value: string;
  unit: string;
  label: string;
}

export const highlights: Highlight[] = [
  { value: '100', unit: 'm', label: 'to Beraliya Forest Reserve' },
  { value: '5', unit: 'min', label: 'to Adahelena waterfall and natural pool' },
  { value: '6', unit: 'km', label: 'to Elpitiya town' },
  { value: '35', unit: 'km', label: 'to Sinharaja Rainforest, a UNESCO World Heritage Site' },
];

export interface Place {
  name: string;
  note?: string;
  distance: string;
}

export const rainforests: Place[] = [
  { name: 'Beraliya Forest Reserve', note: 'Begins just beyond the resort', distance: '100 m' },
  { name: 'Poddiwela Forest Reserve', distance: '9 km' },
  { name: 'Mount Dilania private rainforest', distance: '10 km' },
  { name: 'Malamura Forest Reserve', distance: '10 km' },
  { name: 'Kanneliya Rainforest', distance: '21 km' },
  { name: 'Sinharaja Rainforest', note: 'UNESCO World Heritage Site', distance: '35 km' },
];

export const waterPlaces: Place[] = [
  { name: 'Adahelena waterfall and natural pool', note: 'Natural swimming pool', distance: '5 min' },
  { name: 'Agaliya natural lake', distance: '20 min' },
  { name: 'Talgaswela lake', distance: '30 min' },
  { name: 'Boraluhena stream', distance: '40 min' },
  { name: 'Godamuna stream and fall', distance: '40 min' },
  { name: 'Poddiwalgoda natural pool', note: 'Beside a forest reserve', distance: '40 min' },
  { name: 'Malamura waterfall and pool', distance: '50 min' },
  { name: 'Kaludiya Pokuna', note: 'A wide natural pool in a beautiful stream', distance: '1 hr' },
  { name: 'Habarakada stream and pool', distance: '1 hr' },
  { name: 'Bambarawana stream', distance: '1 hr' },
  { name: 'Dooli Ella waterfall and pool', distance: '1 hr 30 min' },
  { name: 'Koggala lake', distance: '1 hr 30 min' },
];

export const coast: Place[] = [
  { name: 'Indian Ocean', distance: '12 km' },
  { name: 'Hikkaduwa Beach', distance: '12 km' },
  { name: 'Kosgoda Beach', distance: '16 km' },
  { name: 'Bentota Beach', distance: '25 km' },
  { name: 'Galle Dutch Fort', distance: '25 km' },
  { name: 'Dondra Point', distance: '56 km' },
];

export const gettingHere: { place: string; detail: string }[] = [
  { place: 'Elpitiya town', detail: '6 km, the closest major town' },
  { place: 'Colombo', detail: 'About 80 km, the capital city' },
  { place: 'Elevation', detail: 'About 36 metres above sea level' },
  { place: 'Range forest office', detail: 'Elpitiya' },
];
