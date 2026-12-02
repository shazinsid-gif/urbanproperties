/*
  Urban Properties — property listings
  ------------------------------------
  Edit this file to add, change or remove homes. Each listing is one object.

  mode      "buy" or "rent"
  price     in rupees (sale price, or monthly rent). Use null for "Price on request".
  type      "Apartment", "Villa", "Independent house" or "Plot"
  beds      number of bedrooms (0 for plots, null if not yet confirmed)
  sqft      built-up area (or plot area for plots)
  status    "Available", "Under offer", "Upcoming" or "Let agreed"
  photo     optional image URL. Without one, the card shows a "photos on request" tile.
  note      your honest note on the home: what you like, and what a buyer should know.
  link      optional page with more detail (e.g. "prados.html")
  sample    true marks placeholder listings. While any sample listing remains,
            the page shows a warning bar so they can't go live by accident.
            Delete every sample listing before launch.
*/
window.LISTINGS = [
  {
    id: "prados-3bhk",
    mode: "buy",
    title: "Project Prados, east facing 3BHK villa",
    area: "Hennur",
    type: "Villa",
    beds: 3,
    sqft: 3591,
    price: null,
    status: "Upcoming",
    photo: "images/Ads/premium.webp",
    note: "A project we represent. Three floors on a 2,858 sq ft plot, inside a small gated community with a clubhouse and pool. Best suited to families who want space and privacy in the north of the city.",
    features: ["Gated community", "Clubhouse and pool", "Private garden", "Covered parking"],
    link: "prados.html",
    sample: false
  },
  {
    id: "prados-4041",
    mode: "buy",
    title: "Project Prados, east facing villa",
    area: "Hennur",
    type: "Villa",
    beds: null, // confirm bedroom count with the floor plan
    sqft: 4041,
    price: null,
    status: "Upcoming",
    photo: "images/Zala_bg-11.webp",
    note: "The largest plan at Prados: 4,041 sq ft built-up across three floors, on a 3,196 sq ft east-facing plot. Ask us for the floor plan and we'll walk you through how families are using the space.",
    features: ["Gated community", "Clubhouse and pool", "Private garden", "Covered parking"],
    link: "prados.html",
    sample: false
  },

  /* ---------- SAMPLE LISTINGS: replace with real homes before launch ---------- */
  {
    id: "lavelle-4bhk",
    mode: "buy",
    title: "4BHK apartment off Lavelle Road",
    area: "Lavelle Road",
    type: "Apartment",
    beds: 4,
    sqft: 3400,
    price: 95000000,
    status: "Available",
    note: "One apartment per floor, on a quiet lane five minutes' walk from Cubbon Park. The building is 12 years old and very well run. The kitchen and bathrooms are original, so budget for a refresh.",
    features: ["One apartment per floor", "3 covered parking spaces", "Staff quarters", "Power backup"],
    sample: true
  },
  {
    id: "jayanagar-house",
    mode: "buy",
    title: "Independent house in Jayanagar 4th Block",
    area: "Jayanagar",
    type: "Independent house",
    beds: 4,
    sqft: 3600,
    price: 110000000,
    status: "Available",
    note: "A rare 40×60 east-facing plot on a tree-lined cross road. The house is solid but dated; most buyers will renovate or rebuild. Title is clean going back to the original BDA allotment.",
    features: ["40×60 plot", "East facing", "Terrace garden", "Car porch for 2"],
    sample: true
  },
  {
    id: "whitefield-villa",
    mode: "buy",
    title: "4BHK villa in a gated community, Whitefield",
    area: "Whitefield",
    type: "Villa",
    beds: 4,
    sqft: 4200,
    price: 68000000,
    status: "Under offer",
    note: "Corner villa facing the community park, ten minutes from the ITPL tech parks and two good international schools. Expect traffic at peak hours on the main road.",
    features: ["Corner unit", "Park facing", "Clubhouse", "Home office"],
    sample: true
  },
  {
    id: "hebbal-3bhk",
    mode: "buy",
    title: "3BHK apartment with lake views, Hebbal",
    area: "Hebbal",
    type: "Apartment",
    beds: 3,
    sqft: 2150,
    price: 32000000,
    status: "Available",
    note: "High floor with an open view over the lake, and quick access to the airport road and the hospitals around Hebbal. The complex is large, so pick a tower away from the main gate for quiet.",
    features: ["Lake view", "High floor", "2 covered parking spaces", "Pool and gym"],
    sample: true
  },
  {
    id: "koramangala-3bhk",
    mode: "buy",
    title: "3BHK apartment in Koramangala 3rd Block",
    area: "Koramangala",
    type: "Apartment",
    beds: 3,
    sqft: 1950,
    price: 36000000,
    status: "Available",
    note: "A low-rise building of 16 apartments, walking distance to cafés and the Inner Ring Road. Morning light in every bedroom. No pool or gym, which keeps maintenance low.",
    features: ["Low-rise building", "Corner apartment", "1 covered parking space", "Lift"],
    sample: true
  },
  {
    id: "hennur-plot",
    mode: "buy",
    title: "Residential plot off Hennur Road",
    area: "Hennur",
    type: "Plot",
    beds: 0,
    sqft: 2400,
    price: 24000000,
    status: "Available",
    note: "A 40×60 plot in an approved layout with tarred roads and underground drainage already in. Good for building a home now or holding as a long-term investment.",
    features: ["40×60", "North facing", "Approved layout", "Water and power connections"],
    sample: true
  },
  {
    id: "indiranagar-rent",
    mode: "rent",
    title: "3BHK independent floor in Indiranagar",
    area: "Indiranagar",
    type: "Independent house",
    beds: 3,
    sqft: 2000,
    price: 160000,
    status: "Available",
    note: "First floor of a family-owned house on a quiet road off 100 Feet Road, with its own entrance and a large balcony. The owners live on the ground floor and are easy to deal with.",
    features: ["Private entrance", "Semi-furnished", "1 car park", "Pets considered"],
    sample: true
  },
  {
    id: "sarjapur-rent",
    mode: "rent",
    title: "4BHK villa on Sarjapur Road",
    area: "Sarjapur Road",
    type: "Villa",
    beds: 4,
    sqft: 3800,
    price: 220000,
    status: "Available",
    note: "Well-kept villa in a mature community with large trees and a strong residents' association. Popular with families at the nearby international schools; available from next month.",
    features: ["Fully furnished", "Private garden", "Clubhouse", "2 car parks"],
    sample: true
  },
  {
    id: "frazer-rent",
    mode: "rent",
    title: "2BHK serviced apartment in Frazer Town",
    area: "Frazer Town",
    type: "Apartment",
    beds: 2,
    sqft: 1250,
    price: 85000,
    status: "Available",
    note: "Fully serviced, with weekly housekeeping and all bills included. Ideal for someone relocating who needs a base for three to six months while they look for a home to buy.",
    features: ["Fully furnished", "Housekeeping included", "Bills included", "Flexible lease"],
    sample: true
  },
  {
    id: "hebbal-rent",
    mode: "rent",
    title: "3BHK apartment near the Hebbal flyover",
    area: "Hebbal",
    type: "Apartment",
    beds: 3,
    sqft: 1850,
    price: 95000,
    status: "Let agreed",
    note: "Ten minutes from the Hebbal hospitals and on the way to the airport. Let to a doctor's family last month; tell us if you'd like something similar.",
    features: ["Semi-furnished", "Pool and gym", "2 car parks", "Power backup"],
    sample: true
  }
];
