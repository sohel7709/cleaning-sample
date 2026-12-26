/* Edit this file to rebrand the site for a client.
   Colors are the variables at the top of index.html; photos are in the img folder. */
const SITE = {
  name: "Brightsill",
  city: "Austin",
  phone: "(512) 555-0142",       // shown on the page and used by every Call button
  whatsapp: "15125550142",       // digits only with country code. Sample number: replace with the client's WhatsApp number
  email: "hello@brightsill.example",
  hours: "Monday to Saturday, 8 AM to 6 PM",
  closedDays: [0],               // 0 is Sunday, 6 is Saturday
  credentials: "",               // shown when filled, only if true for the client, e.g. "Licensed, bonded and insured in Texas"
  areas: ["Downtown", "Hyde Park", "Zilker", "Mueller", "South Congress", "Tarrytown", "Barton Hills", "Travis Heights", "Allandale", "West Lake Hills"],
  zips: ["78701", "78702", "78703", "78704", "78705", "78722", "78723", "78731", "78746", "78751", "78756", "78757"],
  currency: "$",
  locale: "en-US",

  // Each service: the question we ask, then [choice, price]
  services: {
    regular: { name: "Standard clean", ask: "How many bedrooms?", repeat: true,
      options: [["Studio or 1", 129], ["2 bedrooms", 159], ["3 bedrooms", 199], ["4 or more", 259]] },
    deep: { name: "Deep clean", ask: "How many bedrooms?",
      options: [["Studio or 1", 229], ["2 bedrooms", 289], ["3 bedrooms", 359], ["4 or more", 459]] },
    kitchen: { name: "Kitchen deep clean", ask: "How big is the kitchen?",
      options: [["Small", 149], ["Average", 179], ["Large or with island", 229]] },
    bathroom: { name: "Bathroom deep clean", ask: "How many bathrooms?",
      options: [["1", 79], ["2", 149], ["3", 209], ["4", 259]] },
    sofa: { name: "Upholstery and rugs", ask: "What are we cleaning?",
      options: [["Sofa", 119], ["Sectional", 179], ["Sofa and area rug", 199]] },
    move: { name: "Move-in or move-out", ask: "How many bedrooms?",
      options: [["Studio or 1", 249], ["2 bedrooms", 319], ["3 bedrooms", 399], ["4 or more", 519]] },
    office: { name: "Office clean", ask: "How big is the office?", repeat: true,
      options: [["Up to 1,000 sq ft", 149], ["Up to 2,500 sq ft", 249], ["Up to 5,000 sq ft", 419]] }
  },
  repeats: [["Just once", 0], ["Weekly", 20], ["Every 2 weeks", 15], ["Every 4 weeks", 10]],   // percent off
  extras: [["Inside the fridge", 35], ["Inside the oven", 35], ["Interior windows", 60], ["Laundry, one load", 25]],
  slots: ["8 to 10 AM", "10 AM to 12 PM", "12 to 2 PM", "2 to 4 PM"]
};

/* Personalise the sample for one business: add ?name=Business%20Name&city=Town to the link.
   With a name or city in the link, the phone and email switch to obvious examples. */
(() => {
  const q = new URLSearchParams(location.search);
  const clean = s => (s || "").replace(/[<>"]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  const name = clean(q.get("name")), city = clean(q.get("city"));
  if (!name && !city) return;
  SITE.personal = true;
  SITE.phone = "(555) 555-0142";
  SITE.whatsapp = "15555550142";
  SITE.email = "hello@yourbusiness.com";
  if (name) SITE.name = name;
  if (city) { SITE.city = city; SITE.areas = [city, "the towns nearby"]; SITE.zips = []; }
})();
