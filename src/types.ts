export type MoleculeId = 'omeprazole' | 'teriparatide' | 'bevacizumab';

export interface MoleculeMeta {
  id: MoleculeId;
  index: string;
  name: string;
  category: string;
  weightDa: number;
  weightLabel: string;
  metaphor: string;
  ratioLabel: string;
  route: string;
  accentHex: string;
}

export const MOLECULES: MoleculeMeta[] = [
  {
    id: 'omeprazole',
    index: '01',
    name: 'Omeprazole',
    category: 'Small Molecule',
    weightDa: 345.4,
    weightLabel: '~345 Da',
    metaphor: 'Pebble',
    ratioLabel: '1× baseline',
    route: 'Daily oral capsule',
    accentHex: '#4F46E5',
  },
  {
    id: 'teriparatide',
    index: '02',
    name: 'Teriparatide',
    category: 'Peptide',
    weightDa: 4118,
    weightLabel: '~4,118 Da',
    metaphor: 'Bicycle',
    ratioLabel: '~12× heavier',
    route: 'Daily micro-pen injection',
    accentHex: '#0D9488',
  },
  {
    id: 'bevacizumab',
    index: '03',
    name: 'Bevacizumab',
    category: 'Antibody',
    weightDa: 149000,
    weightLabel: '~149,000 Da',
    metaphor: 'Cargo ship',
    ratioLabel: '~432× heavier',
    route: 'IV drip every 2–3 weeks',
    accentHex: '#F97316',
  },
];
