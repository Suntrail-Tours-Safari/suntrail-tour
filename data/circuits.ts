// Circuits data

export const circuitsData = [
  {
    id: 1,
    slug: "circuit-1",
    title: "Circuit 1",
    desc: "Description for Circuit 1",
    highlights: ["Highlight 1", "Highlight 2", "Highlight 3"],
    duration: "7 days",
    price: "$1000",
    image: "/images/circuit1.jpg",
    inclus: ["Accommodation", "Meals", "Transport"],
    exclusions: ["Flights", "Visa fees"], 
    itinerary: [
      {
        day: 1,
        location: "Location 1",
        desc: "Description for Day 1",
        activities: ["Activity 1", "Activity 2"],
      },
    ],
    itineraryDetails: [],
    map: "",
    category: "Autotour",
    type: "luxe",
    people: 2,
  },
];
