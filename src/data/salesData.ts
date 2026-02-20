export interface SaleRecord {
  quarter: string;
  segment: string;
  region: string;
  account: string;
  saleAmount: number;
  seller: string;
}

export const SALES_DATA: SaleRecord[] = [
  { quarter: "2024-Q1", segment: "Enterprise", region: "EMEA", account: "Prime Tech", saleAmount: 63144, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "EMEA", account: "Blue Holdings", saleAmount: 198170, seller: "Casey Nguyen" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "EMEA", account: "Vertex Systems", saleAmount: 108903, seller: "Jordan Lee" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "EMEA", account: "Blue Industries", saleAmount: 125334, seller: "Chris Patel" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "EMEA", account: "Atlas Corp", saleAmount: 170073, seller: "Alex Morgan" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "US", account: "Summit Solutions", saleAmount: 162666, seller: "Taylor Kim" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "US", account: "Summit Tech", saleAmount: 72006, seller: "Jamie Cohen" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "US", account: "Next Solutions", saleAmount: 69362, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Enterprise", region: "US", account: "Nova Enterprises", saleAmount: 70411, seller: "Casey Nguyen" },
  { quarter: "2024-Q1", segment: "Micro", region: "APJ", account: "Global Enterprises", saleAmount: 2193, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Micro", region: "APJ", account: "Vertex Industries", saleAmount: 3881, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Micro", region: "EMEA", account: "Global Holdings", saleAmount: 6378, seller: "Sam Rivera" },
  { quarter: "2024-Q1", segment: "Micro", region: "EMEA", account: "Nimbus Corp", saleAmount: 4770, seller: "Casey Nguyen" },
  { quarter: "2024-Q1", segment: "Micro", region: "EMEA", account: "Atlas Labs", saleAmount: 3002, seller: "Jamie Cohen" },
  { quarter: "2024-Q1", segment: "Micro", region: "EMEA", account: "Blue Corp", saleAmount: 8259, seller: "Jamie Cohen" },
  { quarter: "2024-Q1", segment: "Micro", region: "US", account: "Quantum Corp", saleAmount: 3647, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Micro", region: "US", account: "Summit Holdings", saleAmount: 7498, seller: "Chris Patel" },
  { quarter: "2024-Q1", segment: "Mid-Market", region: "APJ", account: "Vertex Holdings", saleAmount: 48278, seller: "Alex Morgan" },
  { quarter: "2024-Q1", segment: "Mid-Market", region: "APJ", account: "Next Corp", saleAmount: 39755, seller: "Jordan Lee" },
  { quarter: "2024-Q1", segment: "Mid-Market", region: "APJ", account: "Atlas Labs", saleAmount: 42669, seller: "Riley Smith" },
  { quarter: "2024-Q1", segment: "Mid-Market", region: "US", account: "Next Industries", saleAmount: 38173, seller: "Casey Nguyen" },
  { quarter: "2024-Q1", segment: "Mid-Market", region: "US", account: "Quantum Enterprises", saleAmount: 33714, seller: "Jordan Lee" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Next Industries", saleAmount: 108513, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Global Corp", saleAmount: 70916, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Nimbus Systems", saleAmount: 189645, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Atlas Industries", saleAmount: 182614, seller: "Sam Rivera" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Next Systems", saleAmount: 78058, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "APJ", account: "Nova Holdings", saleAmount: 168096, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "EMEA", account: "Atlas Systems", saleAmount: 160604, seller: "Alex Morgan" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "EMEA", account: "Global Holdings", saleAmount: 81427, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "EMEA", account: "Nova Tech", saleAmount: 114823, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "US", account: "Blue Corp", saleAmount: 144800, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "US", account: "Atlas Holdings", saleAmount: 90515, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "US", account: "Atlas Holdings", saleAmount: 133010, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Enterprise", region: "US", account: "Blue Systems", saleAmount: 166307, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Micro", region: "APJ", account: "Global Tech", saleAmount: 4257, seller: "Jamie Cohen" },
  { quarter: "2024-Q2", segment: "Micro", region: "APJ", account: "Prime Systems", saleAmount: 9423, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Micro", region: "APJ", account: "Summit Tech", saleAmount: 5415, seller: "Alex Morgan" },
  { quarter: "2024-Q2", segment: "Micro", region: "APJ", account: "Blue Holdings", saleAmount: 2582, seller: "Casey Nguyen" },
  { quarter: "2024-Q2", segment: "Micro", region: "EMEA", account: "Atlas Industries", saleAmount: 8046, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Micro", region: "US", account: "Next Industries", saleAmount: 1949, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Micro", region: "US", account: "Quantum Corp", saleAmount: 1626, seller: "Jordan Lee" },
  { quarter: "2024-Q2", segment: "Micro", region: "US", account: "Summit Solutions", saleAmount: 2076, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Micro", region: "US", account: "Atlas Labs", saleAmount: 2882, seller: "Sam Rivera" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "APJ", account: "Summit Labs", saleAmount: 23934, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "APJ", account: "Atlas Tech", saleAmount: 16112, seller: "Chris Patel" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "APJ", account: "Quantum Industries", saleAmount: 35102, seller: "Taylor Kim" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "APJ", account: "Prime Holdings", saleAmount: 42471, seller: "Sam Rivera" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "APJ", account: "Global Solutions", saleAmount: 35470, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "EMEA", account: "Next Industries", saleAmount: 27807, seller: "Casey Nguyen" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "EMEA", account: "Nova Holdings", saleAmount: 31123, seller: "Sam Rivera" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "EMEA", account: "Quantum Enterprises", saleAmount: 29127, seller: "Sam Rivera" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "EMEA", account: "Atlas Industries", saleAmount: 20140, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "US", account: "Prime Corp", saleAmount: 12847, seller: "Riley Smith" },
  { quarter: "2024-Q2", segment: "Mid-Market", region: "US", account: "Nova Tech", saleAmount: 32935, seller: "Chris Patel" },
  { quarter: "2024-Q3", segment: "Enterprise", region: "APJ", account: "Atlas Systems", saleAmount: 98712, seller: "Jordan Lee" },
  { quarter: "2024-Q3", segment: "Enterprise", region: "APJ", account: "Vertex Holdings", saleAmount: 95620, seller: "Sam Rivera" },
  { quarter: "2024-Q3", segment: "Enterprise", region: "APJ", account: "Quantum Systems", saleAmount: 150281, seller: "Chris Patel" },
  { quarter: "2024-Q3", segment: "Enterprise", region: "US", account: "Quantum Corp", saleAmount: 191078, seller: "Riley Smith" },
  { quarter: "2024-Q3", segment: "Enterprise", region: "US", account: "Nova Solutions", saleAmount: 181672, seller: "Casey Nguyen" },
  { quarter: "2024-Q3", segment: "Micro", region: "APJ", account: "Quantum Enterprises", saleAmount: 2874, seller: "Chris Patel" },
  { quarter: "2024-Q3", segment: "Micro", region: "APJ", account: "Global Enterprises", saleAmount: 5530, seller: "Sam Rivera" },
  { quarter: "2024-Q3", segment: "Micro", region: "EMEA", account: "Global Systems", saleAmount: 4394, seller: "Chris Patel" },
  { quarter: "2024-Q3", segment: "Micro", region: "EMEA", account: "Vertex Systems", saleAmount: 2041, seller: "Riley Smith" },
  { quarter: "2024-Q3", segment: "Micro", region: "EMEA", account: "Vertex Systems", saleAmount: 3324, seller: "Alex Morgan" },
  { quarter: "2024-Q3", segment: "Micro", region: "US", account: "Nova Solutions", saleAmount: 6442, seller: "Jamie Cohen" },
  { quarter: "2024-Q3", segment: "Micro", region: "US", account: "Nova Tech", saleAmount: 5786, seller: "Taylor Kim" },
  { quarter: "2024-Q3", segment: "Micro", region: "US", account: "Summit Corp", saleAmount: 8195, seller: "Jordan Lee" },
  { quarter: "2024-Q3", segment: "Mid-Market", region: "APJ", account: "Nimbus Corp", saleAmount: 32187, seller: "Jamie Cohen" },
  { quarter: "2024-Q3", segment: "Mid-Market", region: "APJ", account: "Nimbus Corp", saleAmount: 40118, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "APJ", account: "Nimbus Holdings", saleAmount: 120765, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "APJ", account: "Vertex Holdings", saleAmount: 136738, seller: "Riley Smith" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "APJ", account: "Global Holdings", saleAmount: 178077, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "EMEA", account: "Vertex Enterprises", saleAmount: 166056, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "EMEA", account: "Quantum Corp", saleAmount: 87286, seller: "Jordan Lee" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "EMEA", account: "Summit Tech", saleAmount: 63258, seller: "Casey Nguyen" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "EMEA", account: "Atlas Labs", saleAmount: 68894, seller: "Jamie Cohen" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "US", account: "Quantum Systems", saleAmount: 150281, seller: "Alex Morgan" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "US", account: "Blue Solutions", saleAmount: 112879, seller: "Taylor Kim" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "US", account: "Summit Industries", saleAmount: 161447, seller: "Jordan Lee" },
  { quarter: "2024-Q4", segment: "Enterprise", region: "US", account: "Atlas Tech", saleAmount: 120109, seller: "Alex Morgan" },
  { quarter: "2024-Q4", segment: "Micro", region: "APJ", account: "Nimbus Solutions", saleAmount: 8612, seller: "Casey Nguyen" },
  { quarter: "2024-Q4", segment: "Micro", region: "APJ", account: "Next Systems", saleAmount: 1672, seller: "Casey Nguyen" },
  { quarter: "2024-Q4", segment: "Micro", region: "EMEA", account: "Next Holdings", saleAmount: 7118, seller: "Riley Smith" },
  { quarter: "2024-Q4", segment: "Micro", region: "EMEA", account: "Global Tech", saleAmount: 2163, seller: "Alex Morgan" },
  { quarter: "2024-Q4", segment: "Micro", region: "EMEA", account: "Next Solutions", saleAmount: 2591, seller: "Alex Morgan" },
  { quarter: "2024-Q4", segment: "Micro", region: "EMEA", account: "Vertex Labs", saleAmount: 2479, seller: "Jamie Cohen" },
  { quarter: "2024-Q4", segment: "Micro", region: "US", account: "Global Labs", saleAmount: 3939, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Micro", region: "US", account: "Atlas Solutions", saleAmount: 5719, seller: "Riley Smith" },
  { quarter: "2024-Q4", segment: "Micro", region: "US", account: "Vertex Enterprises", saleAmount: 6585, seller: "Taylor Kim" },
  { quarter: "2024-Q4", segment: "Micro", region: "US", account: "Summit Tech", saleAmount: 1125, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "APJ", account: "Nimbus Labs", saleAmount: 30000, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "APJ", account: "Next Corp", saleAmount: 31503, seller: "Jordan Lee" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Next Systems", saleAmount: 49920, seller: "Taylor Kim" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Prime Industries", saleAmount: 27407, seller: "Jamie Cohen" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Vertex Enterprises", saleAmount: 36191, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Next Enterprises", saleAmount: 25679, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Atlas Solutions", saleAmount: 14575, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "EMEA", account: "Prime Tech", saleAmount: 21419, seller: "Sam Rivera" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "US", account: "Nova Holdings", saleAmount: 10110, seller: "Chris Patel" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "US", account: "Global Corp", saleAmount: 38562, seller: "Riley Smith" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "US", account: "Global Corp", saleAmount: 48112, seller: "Casey Nguyen" },
  { quarter: "2024-Q4", segment: "Mid-Market", region: "US", account: "Blue Labs", saleAmount: 45682, seller: "Casey Nguyen" },
  { quarter: "2025-Q1", segment: "Enterprise", region: "APJ", account: "Global Systems", saleAmount: 196295, seller: "Jamie Cohen" },
  { quarter: "2025-Q1", segment: "Enterprise", region: "APJ", account: "Nova Labs", saleAmount: 64711, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Enterprise", region: "EMEA", account: "Nova Systems", saleAmount: 190763, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Enterprise", region: "EMEA", account: "Vertex Labs", saleAmount: 155486, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Enterprise", region: "EMEA", account: "Next Tech", saleAmount: 153758, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Micro", region: "APJ", account: "Blue Tech", saleAmount: 3159, seller: "Alex Morgan" },
  { quarter: "2025-Q1", segment: "Micro", region: "EMEA", account: "Quantum Systems", saleAmount: 5889, seller: "Chris Patel" },
  { quarter: "2025-Q1", segment: "Micro", region: "EMEA", account: "Blue Enterprises", saleAmount: 7038, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Micro", region: "EMEA", account: "Next Labs", saleAmount: 6751, seller: "Alex Morgan" },
  { quarter: "2025-Q1", segment: "Micro", region: "US", account: "Prime Systems", saleAmount: 1152, seller: "Riley Smith" },
  { quarter: "2025-Q1", segment: "Micro", region: "US", account: "Nova Labs", saleAmount: 4441, seller: "Chris Patel" },
  { quarter: "2025-Q1", segment: "Micro", region: "US", account: "Atlas Holdings", saleAmount: 9785, seller: "Casey Nguyen" },
  { quarter: "2025-Q1", segment: "Micro", region: "US", account: "Global Enterprises", saleAmount: 7209, seller: "Casey Nguyen" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "APJ", account: "Global Labs", saleAmount: 16698, seller: "Jordan Lee" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Atlas Tech", saleAmount: 46346, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Global Labs", saleAmount: 23342, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Vertex Corp", saleAmount: 42798, seller: "Riley Smith" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Vertex Corp", saleAmount: 39939, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Prime Systems", saleAmount: 40692, seller: "Jordan Lee" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "EMEA", account: "Prime Systems", saleAmount: 13447, seller: "Taylor Kim" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "US", account: "Quantum Systems", saleAmount: 20732, seller: "Sam Rivera" },
  { quarter: "2025-Q1", segment: "Mid-Market", region: "US", account: "Global Systems", saleAmount: 22621, seller: "Casey Nguyen" },
  { quarter: "2025-Q2", segment: "Enterprise", region: "APJ", account: "Global Tech", saleAmount: 132694, seller: "Jamie Cohen" },
  { quarter: "2025-Q2", segment: "Enterprise", region: "APJ", account: "Next Holdings", saleAmount: 91460, seller: "Riley Smith" },
  { quarter: "2025-Q2", segment: "Enterprise", region: "EMEA", account: "Atlas Corp", saleAmount: 93134, seller: "Sam Rivera" },
  { quarter: "2025-Q2", segment: "Micro", region: "APJ", account: "Atlas Tech", saleAmount: 6310, seller: "Riley Smith" },
  { quarter: "2025-Q2", segment: "Micro", region: "APJ", account: "Global Labs", saleAmount: 5669, seller: "Taylor Kim" },
  { quarter: "2025-Q2", segment: "Micro", region: "APJ", account: "Summit Tech", saleAmount: 5542, seller: "Taylor Kim" },
  { quarter: "2025-Q2", segment: "Micro", region: "EMEA", account: "Global Systems", saleAmount: 8606, seller: "Sam Rivera" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "APJ", account: "Global Industries", saleAmount: 22465, seller: "Riley Smith" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "APJ", account: "Global Corp", saleAmount: 24722, seller: "Chris Patel" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "APJ", account: "Nova Corp", saleAmount: 41308, seller: "Jordan Lee" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "APJ", account: "Vertex Tech", saleAmount: 45559, seller: "Riley Smith" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "EMEA", account: "Next Tech", saleAmount: 28536, seller: "Sam Rivera" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "EMEA", account: "Vertex Solutions", saleAmount: 23159, seller: "Taylor Kim" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "EMEA", account: "Summit Systems", saleAmount: 39622, seller: "Chris Patel" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "US", account: "Summit Corp", saleAmount: 46424, seller: "Alex Morgan" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "US", account: "Atlas Labs", saleAmount: 33056, seller: "Riley Smith" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "US", account: "Quantum Industries", saleAmount: 44810, seller: "Jamie Cohen" },
  { quarter: "2025-Q2", segment: "Mid-Market", region: "US", account: "Summit Corp", saleAmount: 39734, seller: "Jamie Cohen" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "APJ", account: "Quantum Tech", saleAmount: 59754, seller: "Sam Rivera" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Vertex Labs", saleAmount: 107493, seller: "Taylor Kim" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Blue Holdings", saleAmount: 150039, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Nova Systems", saleAmount: 69724, seller: "Taylor Kim" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Prime Systems", saleAmount: 182634, seller: "Casey Nguyen" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Nova Enterprises", saleAmount: 73084, seller: "Casey Nguyen" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Prime Systems", saleAmount: 111295, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "EMEA", account: "Vertex Holdings", saleAmount: 125894, seller: "Jordan Lee" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "US", account: "Prime Holdings", saleAmount: 184066, seller: "Jordan Lee" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "US", account: "Nova Labs", saleAmount: 128279, seller: "Jamie Cohen" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "US", account: "Summit Tech", saleAmount: 76013, seller: "Chris Patel" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "US", account: "Prime Industries", saleAmount: 112601, seller: "Jamie Cohen" },
  { quarter: "2025-Q3", segment: "Enterprise", region: "US", account: "Nova Labs", saleAmount: 106955, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Micro", region: "APJ", account: "Next Enterprises", saleAmount: 5092, seller: "Jordan Lee" },
  { quarter: "2025-Q3", segment: "Micro", region: "APJ", account: "Vertex Corp", saleAmount: 8454, seller: "Sam Rivera" },
  { quarter: "2025-Q3", segment: "Micro", region: "APJ", account: "Prime Enterprises", saleAmount: 7246, seller: "Jamie Cohen" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Nimbus Labs", saleAmount: 3664, seller: "Casey Nguyen" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Nimbus Industries", saleAmount: 7570, seller: "Alex Morgan" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Vertex Solutions", saleAmount: 8657, seller: "Taylor Kim" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Blue Holdings", saleAmount: 6934, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Blue Tech", saleAmount: 3485, seller: "Taylor Kim" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Blue Industries", saleAmount: 7248, seller: "Casey Nguyen" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Global Systems", saleAmount: 8450, seller: "Jordan Lee" },
  { quarter: "2025-Q3", segment: "Micro", region: "US", account: "Nimbus Holdings", saleAmount: 7815, seller: "Jordan Lee" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "APJ", account: "Prime Labs", saleAmount: 18167, seller: "Sam Rivera" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "APJ", account: "Next Enterprises", saleAmount: 44533, seller: "Sam Rivera" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "EMEA", account: "Nimbus Solutions", saleAmount: 41108, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "EMEA", account: "Summit Corp", saleAmount: 31122, seller: "Chris Patel" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "EMEA", account: "Quantum Holdings", saleAmount: 16489, seller: "Riley Smith" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "EMEA", account: "Nova Corp", saleAmount: 49348, seller: "Sam Rivera" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "US", account: "Nimbus Tech", saleAmount: 16449, seller: "Alex Morgan" },
  { quarter: "2025-Q3", segment: "Mid-Market", region: "US", account: "Next Labs", saleAmount: 20003, seller: "Riley Smith" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Nova Systems", saleAmount: 90066, seller: "Taylor Kim" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Global Industries", saleAmount: 66784, seller: "Casey Nguyen" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Nova Corp", saleAmount: 173049, seller: "Riley Smith" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Nimbus Labs", saleAmount: 157046, seller: "Casey Nguyen" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Nova Industries", saleAmount: 91517, seller: "Sam Rivera" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "APJ", account: "Nimbus Enterprises", saleAmount: 140472, seller: "Casey Nguyen" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "EMEA", account: "Nimbus Enterprises", saleAmount: 54520, seller: "Jordan Lee" },
  { quarter: "2025-Q4", segment: "Enterprise", region: "US", account: "Nova Systems", saleAmount: 161037, seller: "Sam Rivera" },
  { quarter: "2025-Q4", segment: "Micro", region: "APJ", account: "Nova Corp", saleAmount: 7211, seller: "Casey Nguyen" },
  { quarter: "2025-Q4", segment: "Micro", region: "APJ", account: "Atlas Enterprises", saleAmount: 1251, seller: "Taylor Kim" },
  { quarter: "2025-Q4", segment: "Micro", region: "EMEA", account: "Next Tech", saleAmount: 3615, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "EMEA", account: "Quantum Corp", saleAmount: 9645, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "EMEA", account: "Nimbus Corp", saleAmount: 3973, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "EMEA", account: "Vertex Solutions", saleAmount: 3116, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "US", account: "Global Systems", saleAmount: 2588, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "US", account: "Prime Holdings", saleAmount: 5558, seller: "Jamie Cohen" },
  { quarter: "2025-Q4", segment: "Micro", region: "US", account: "Quantum Enterprises", saleAmount: 4475, seller: "Casey Nguyen" },
  { quarter: "2025-Q4", segment: "Micro", region: "US", account: "Vertex Systems", saleAmount: 9032, seller: "Riley Smith" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "APJ", account: "Next Solutions", saleAmount: 26162, seller: "Sam Rivera" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "APJ", account: "Atlas Solutions", saleAmount: 47423, seller: "Riley Smith" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "APJ", account: "Global Corp", saleAmount: 24267, seller: "Alex Morgan" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "APJ", account: "Summit Labs", saleAmount: 18612, seller: "Jordan Lee" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "US", account: "Global Enterprises", saleAmount: 21120, seller: "Jordan Lee" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "US", account: "Global Enterprises", saleAmount: 46127, seller: "Taylor Kim" },
  { quarter: "2025-Q4", segment: "Mid-Market", region: "US", account: "Next Industries", saleAmount: 43577, seller: "Jordan Lee" },
];

// --- Aggregation Helpers ---

export function getQuarters(): string[] {
  const set = new Set(SALES_DATA.map(d => d.quarter));
  return Array.from(set).sort();
}

export function getTotalRevenue(): number {
  return SALES_DATA.reduce((sum, d) => sum + d.saleAmount, 0);
}

export function getUniqueAccounts(): number {
  return new Set(SALES_DATA.map(d => d.account)).size;
}

export function getUniqueSellers(): number {
  return new Set(SALES_DATA.map(d => d.seller)).size;
}

export function getRevenueByQuarter(): { quarter: string; revenue: number }[] {
  const map = new Map<string, number>();
  for (const d of SALES_DATA) {
    map.set(d.quarter, (map.get(d.quarter) || 0) + d.saleAmount);
  }
  return getQuarters().map(q => ({ quarter: q, revenue: map.get(q) || 0 }));
}

export function getRevenueByQuarterAndSegment(): { quarter: string; Enterprise: number; "Mid-Market": number; Micro: number }[] {
  const quarters = getQuarters();
  const result: { quarter: string; Enterprise: number; "Mid-Market": number; Micro: number }[] = [];
  for (const q of quarters) {
    const qData = SALES_DATA.filter(d => d.quarter === q);
    result.push({
      quarter: q,
      Enterprise: qData.filter(d => d.segment === "Enterprise").reduce((s, d) => s + d.saleAmount, 0),
      "Mid-Market": qData.filter(d => d.segment === "Mid-Market").reduce((s, d) => s + d.saleAmount, 0),
      Micro: qData.filter(d => d.segment === "Micro").reduce((s, d) => s + d.saleAmount, 0),
    });
  }
  return result;
}

export function getRevenueByQuarterAndRegion(): { quarter: string; APJ: number; EMEA: number; US: number }[] {
  const quarters = getQuarters();
  const result: { quarter: string; APJ: number; EMEA: number; US: number }[] = [];
  for (const q of quarters) {
    const qData = SALES_DATA.filter(d => d.quarter === q);
    result.push({
      quarter: q,
      APJ: qData.filter(d => d.region === "APJ").reduce((s, d) => s + d.saleAmount, 0),
      EMEA: qData.filter(d => d.region === "EMEA").reduce((s, d) => s + d.saleAmount, 0),
      US: qData.filter(d => d.region === "US").reduce((s, d) => s + d.saleAmount, 0),
    });
  }
  return result;
}

export interface SegmentSummary {
  segment: string;
  totalRevenue: number;
  dealCount: number;
  avgDealSize: number;
}

export function getSegmentSummary(): SegmentSummary[] {
  const segments = ["Enterprise", "Mid-Market", "Micro"];
  return segments.map(seg => {
    const deals = SALES_DATA.filter(d => d.segment === seg);
    const total = deals.reduce((s, d) => s + d.saleAmount, 0);
    return { segment: seg, totalRevenue: total, dealCount: deals.length, avgDealSize: Math.round(total / deals.length) };
  });
}

export interface RegionSummary {
  region: string;
  totalRevenue: number;
  dealCount: number;
  avgDealSize: number;
}

export function getRegionSummary(): RegionSummary[] {
  const regions = ["APJ", "EMEA", "US"];
  return regions.map(reg => {
    const deals = SALES_DATA.filter(d => d.region === reg);
    const total = deals.reduce((s, d) => s + d.saleAmount, 0);
    return { region: reg, totalRevenue: total, dealCount: deals.length, avgDealSize: Math.round(total / deals.length) };
  });
}

export interface SellerSummary {
  seller: string;
  totalRevenue: number;
  dealCount: number;
  avgDealSize: number;
  topSegment: string;
  topRegion: string;
}

export function getSellerSummary(): SellerSummary[] {
  const sellerSet = new Set(SALES_DATA.map(d => d.seller));
  const result: SellerSummary[] = [];
  for (const seller of sellerSet) {
    const deals = SALES_DATA.filter(d => d.seller === seller);
    const total = deals.reduce((s, d) => s + d.saleAmount, 0);

    const segRevenue = new Map<string, number>();
    const regRevenue = new Map<string, number>();
    for (const d of deals) {
      segRevenue.set(d.segment, (segRevenue.get(d.segment) || 0) + d.saleAmount);
      regRevenue.set(d.region, (regRevenue.get(d.region) || 0) + d.saleAmount);
    }

    let topSegment = "";
    let topSegVal = 0;
    for (const [k, v] of segRevenue) { if (v > topSegVal) { topSegVal = v; topSegment = k; } }

    let topRegion = "";
    let topRegVal = 0;
    for (const [k, v] of regRevenue) { if (v > topRegVal) { topRegVal = v; topRegion = k; } }

    result.push({ seller, totalRevenue: total, dealCount: deals.length, avgDealSize: Math.round(total / deals.length), topSegment, topRegion });
  }
  return result.sort((a, b) => b.totalRevenue - a.totalRevenue);
}

export interface AccountSummary {
  account: string;
  totalRevenue: number;
  dealCount: number;
  segment: string;
  region: string;
}

export function getAccountSummary(): AccountSummary[] {
  const accountMap = new Map<string, { totalRevenue: number; dealCount: number; segment: string; region: string }>();
  for (const d of SALES_DATA) {
    const existing = accountMap.get(d.account);
    if (existing) {
      existing.totalRevenue += d.saleAmount;
      existing.dealCount++;
    } else {
      accountMap.set(d.account, { totalRevenue: d.saleAmount, dealCount: 1, segment: d.segment, region: d.region });
    }
  }
  const result: AccountSummary[] = [];
  for (const [account, data] of accountMap) {
    result.push({ account, ...data });
  }
  return result.sort((a, b) => b.totalRevenue - a.totalRevenue);
}

export function getYoYGrowth(): number {
  const rev2024 = SALES_DATA.filter(d => d.quarter.startsWith("2024")).reduce((s, d) => s + d.saleAmount, 0);
  const rev2025 = SALES_DATA.filter(d => d.quarter.startsWith("2025")).reduce((s, d) => s + d.saleAmount, 0);
  return rev2024 > 0 ? Math.round(((rev2025 - rev2024) / rev2024) * 100) : 0;
}

export function getRevenue2024(): number {
  return SALES_DATA.filter(d => d.quarter.startsWith("2024")).reduce((s, d) => s + d.saleAmount, 0);
}

export function getRevenue2025(): number {
  return SALES_DATA.filter(d => d.quarter.startsWith("2025")).reduce((s, d) => s + d.saleAmount, 0);
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString();
}
