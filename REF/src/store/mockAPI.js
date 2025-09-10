
export const mockProperties = [ 
  {
    id: 1,
    name: "Luxury Villa Paradise",
    price: 5000000,
    city: "Mumbai",
    type: "Bungalow",
    owner: "Raj Sharma",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
    description: "Experience luxury living in this stunning villa featuring contemporary design, premium finishes, and breathtaking views. Perfect for families seeking comfort and elegance.",
    bedrooms: 4,
    bathrooms: 3,
    area: "3500 sq ft",
    rating: 4.8,
    amenities: ["Swimming Pool", "Garden", "Parking", "Security", "Gym"]
  },
  {
    id: 2,
    name: "Modern Apartment Elite",
    price: 2500000,
    city: "Delhi",
    type: "Flat",
    owner: "Priya Singh",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
    description: "Contemporary apartment in prime location with all modern facilities. Ideal for urban professionals and small families.",
    bedrooms: 2,
    bathrooms: 2,
    area: "1200 sq ft",
    rating: 4.5,
    amenities: ["Lift", "Security", "Power Backup", "Parking"]
  },
  {
    id: 3,
    name: "Prime Commercial Hub",
    price: 8000000,
    city: "Bangalore",
    type: "Commercial Land",
    owner: "Amit Patel",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    description: "Strategic commercial space in IT corridor. Perfect for offices, retail stores, or mixed-use development.",
    bedrooms: 0,
    bathrooms: 4,
    area: "5000 sq ft",
    rating: 4.7,
    amenities: ["Central AC", "High Speed Internet", "Parking", "Security", "Cafeteria"]
  },
  {
    id: 4,
    name: "Cozy Corner Shop",
    price: 1500000,
    city: "Pune",
    type: "Shop",
    owner: "Meera Joshi",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    description: "Well-located retail space in busy marketplace. Great visibility and foot traffic for your business.",
    bedrooms: 0,
    bathrooms: 1,
    area: "800 sq ft",
    rating: 4.2,
    amenities: ["Street Facing", "Parking", "Storage"]
  },
  {
    id: 5,
    name: "Residential Plot Green",
    price: 3000000,
    city: "Chennai",
    type: "Residential Land",
    owner: "Suresh Kumar",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
    description: "Prime residential plot in developing area. Perfect for building your dream home with ample space.",
    bedrooms: 0,
    bathrooms: 0,
    area: "2400 sq ft",
    rating: 4.3,
    amenities: ["Corner Plot", "Road Access", "Electricity", "Water Connection"]
  },
  {
    id: 6,
    name: "Penthouse Supreme",
    price: 9500000,
    city: "Mumbai",
    type: "Flat",
    owner: "Kavya Reddy",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
    description: "Luxurious penthouse with panoramic city views. Features premium amenities and sophisticated interiors.",
    bedrooms: 3,
    bathrooms: 3,
    area: "2800 sq ft",
    rating: 4.9,
    amenities: ["Private Terrace", "Jacuzzi", "Home Theater", "Smart Home", "Concierge"]
  }
];
export const mockAPI = {
  fetchProperties: () => new Promise(resolve => setTimeout(() => resolve(mockProperties), 800)),
  fetchPropertyById: (id) => new Promise((resolve, reject) => {
    setTimeout(() => {
      const property = mockProperties.find(p => p.id === parseInt(id));
      property ? resolve(property) : reject(new Error('Property not found'));
    }, 500);
  })
};
