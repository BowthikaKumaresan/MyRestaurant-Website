export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
}

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: 1,
    name: "Bruschetta Trio",
    description: "Traditional tomato basil, ricotta honey, and mushroom truffle on artisan bread",
    price: "$16",
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "appetizers",
    popular: true,
    vegetarian: true
  },
  {
    id: 2,
    name: "Burrata Caprese",
    description: "Creamy burrata with heirloom tomatoes, fresh basil, and aged balsamic",
    price: "$18",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "appetizers",
    vegetarian: true
  },
  {
    id: 3,
    name: "Calamari Fritti",
    description: "Tender squid rings with marinara sauce and lemon aioli",
    price: "$15",
    image: "https://images.pexels.com/photos/5474640/pexels-photo-5474640.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "appetizers"
  },
  
  // Mains
  {
    id: 4,
    name: "Osso Buco Milanese",
    description: "Braised veal shanks with saffron risotto and gremolata",
    price: "$38",
    image: "https://images.pexels.com/photos/3662136/pexels-photo-3662136.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "mains",
    popular: true
  },
  {
    id: 5,
    name: "Lobster Ravioli",
    description: "House-made pasta filled with Maine lobster in creamy tomato bisque",
    price: "$34",
    image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "mains",
    popular: true
  },
  {
    id: 6,
    name: "Branzino Mediterranean",
    description: "Pan-seared sea bass with olive tapenade, roasted vegetables, and lemon butter",
    price: "$32",
    image: "https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "mains"
  },
  {
    id: 7,
    name: "Ribeye Fiorentina",
    description: "32oz dry-aged ribeye with rosemary potatoes and seasonal vegetables",
    price: "$65",
    image: "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "mains"
  },
  {
    id: 8,
    name: "Pappardelle Bolognese",
    description: "Wide ribbon pasta with slow-simmered meat sauce and aged Parmigiano",
    price: "$28",
    image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "mains"
  },

  // Desserts
  {
    id: 9,
    name: "Tiramisu",
    description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
    price: "$12",
    image: "https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "desserts",
    popular: true
  },
  {
    id: 10,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center, vanilla gelato, and berry compote",
    price: "$14",
    image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "desserts"
  },
  {
    id: 11,
    name: "Panna Cotta",
    description: "Silky vanilla custard with seasonal fruit coulis and almond tuile",
    price: "$11",
    image: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "desserts",
    vegetarian: true
  },
  {
    id: 12,
    name: "Cannoli Siciliani",
    description: "Traditional Sicilian pastry shells filled with sweet ricotta and pistachios",
    price: "$10",
    image: "https://images.pexels.com/photos/4099236/pexels-photo-4099236.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    category: "desserts",
    vegetarian: true
  }
];

export const menuCategories = [
  { id: 'all', name: 'All Items', icon: '🍽️' },
  { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
  { id: 'mains', name: 'Main Courses', icon: '🍖' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' }
];