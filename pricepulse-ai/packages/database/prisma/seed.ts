import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@pricepulse.ai' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@pricepulse.ai',
      password: '$2b$10$YourHashedPasswordHere', // Change in production
      name: 'Admin User',
      role: 'SUPER_ADMIN',
    },
  });

  console.log('Admin user created:', admin.email);

  // Create stores
  const stores = [
    // General Marketplace
    { name: 'Daraz', slug: 'daraz', url: 'https://daraz.com.bd' },
    { name: 'AjkerDeal', slug: 'ajkerdeal', url: 'https://ajkerdeal.com' },
    { name: 'Othoba', slug: 'othoba', url: 'https://othoba.com' },
    { name: 'PriyoShop', slug: 'priyoshop', url: 'https://priyoshop.com' },
    { name: 'Dorkar', slug: 'dorkar', url: 'https://dorkar.com' },
    
    // Electronics
    { name: 'Star Tech', slug: 'startech', url: 'https://startech.com.bd' },
    { name: 'Ryans', slug: 'ryans', url: 'https://ryanscomputers.com' },
    { name: 'Pickaboo', slug: 'pickaboo', url: 'https://pickaboo.com' },
    { name: 'Gadget & Gear', slug: 'gadget-gear', url: 'https://gadgetandgear.com' },
    { name: 'TechLand', slug: 'techland', url: 'https://techlandbd.com' },
    { name: 'Computer Mania', slug: 'computer-mania', url: 'https://computermania.com.bd' },
    
    // Fashion
    { name: 'Aarong', slug: 'aarong', url: 'https://aarong.com' },
    { name: 'Yellow', slug: 'yellow', url: 'https://yellowbd.com' },
    { name: "Le Reve", slug: 'le-reve', url: 'https://lereve.com.bd' },
    { name: "Cat's Eye", slug: 'cats-eye', url: 'https://catseye.com.bd' },
    { name: 'Easy Fashion', slug: 'easy-fashion', url: 'https://easyfashion.com.bd' },
    { name: 'Apex', slug: 'apex', url: 'https://apexfootwear.com' },
    { name: 'Bata', slug: 'bata', url: 'https://bata.com.bd' },
    
    // Books
    { name: 'Rokomari', slug: 'rokomari', url: 'https://rokomari.com' },
    
    // Groceries
    { name: 'Chaldal', slug: 'chaldal', url: 'https://chaldal.com' },
    { name: 'Shwapno', slug: 'shwapno', url: 'https://shwapno.com' },
    { name: 'Meena Click', slug: 'meena-click', url: 'https://meenaclick.com' },
    { name: 'Khaas Food', slug: 'khaas-food', url: 'https://khaasfood.com' },
    { name: 'Agora', slug: 'agora', url: 'https://agorabd.com' },
    { name: 'Unimart', slug: 'unimart', url: 'https://unimart.com.bd' },
    
    // Food Delivery
    { name: 'Foodpanda', slug: 'foodpanda', url: 'https://foodpanda.com.bd' },
    { name: 'Pathao Food', slug: 'pathao-food', url: 'https://food.pathao.com' },
    { name: 'HungryNaki', slug: 'hungrynaki', url: 'https://hungrynaki.com' },
    
    // Restaurant Chains
    { name: 'KFC', slug: 'kfc-bd', url: 'https://kfc.com.bd' },
    { name: 'Pizza Hut', slug: 'pizza-hut-bd', url: 'https://pizzahut.com.bd' },
    { name: 'Burger King', slug: 'burger-king-bd', url: 'https://burgerking.com.bd' },
    { name: "Domino's", slug: 'dominos-bd', url: 'https://dominos.com.bd' },
    { name: 'BFC', slug: 'bfc', url: 'https://bfc.com.bd' },
    { name: 'Madchef', slug: 'madchef', url: 'https://madchef.com.bd' },
    { name: 'Chillox', slug: 'chillox', url: 'https://chillox.com' },
    { name: "Sultan's Dine", slug: 'sultans-dine', url: 'https://sultansdine.com' },
    
    // Beauty
    { name: 'Shajgoj', slug: 'shajgoj', url: 'https://shajgoj.com' },
    
    // Pharmacy
    { name: 'Arogga', slug: 'arogga', url: 'https://arogga.com' },
    { name: 'ePharma', slug: 'epharma', url: 'https://epharmabd.com' },
    
    // Travel
    { name: 'ShareTrip', slug: 'sharetrip', url: 'https://sharetrip.net' },
    { name: 'Shohoz', slug: 'shohoz', url: 'https://shohoz.com' },
    { name: 'GoZayaan', slug: 'gozayaan', url: 'https://gozayaan.com' },
  ];

  for (const store of stores) {
    await prisma.store.upsert({
      where: { slug: store.slug },
      update: {},
      create: {
        ...store,
        categories: [],
        isActive: true,
      },
    });
    console.log(`Store created: ${store.name}`);
  }

  // Create categories
  const categories = [
    { name: 'Electronics', slug: 'electronics', level: 0 },
    { name: 'Mobile Phones', slug: 'mobile-phones', level: 1, parent: 'electronics' },
    { name: 'Laptops', slug: 'laptops', level: 1, parent: 'electronics' },
    { name: 'Computers', slug: 'computers', level: 1, parent: 'electronics' },
    { name: 'Audio', slug: 'audio', level: 1, parent: 'electronics' },
    { name: 'Cameras', slug: 'cameras', level: 1, parent: 'electronics' },
    
    { name: 'Fashion', slug: 'fashion', level: 0 },
    { name: 'Men', slug: 'men-fashion', level: 1, parent: 'fashion' },
    { name: 'Women', slug: 'women-fashion', level: 1, parent: 'fashion' },
    { name: 'Kids', slug: 'kids-fashion', level: 1, parent: 'fashion' },
    { name: 'Shoes', slug: 'shoes', level: 1, parent: 'fashion' },
    { name: 'Bags', slug: 'bags', level: 1, parent: 'fashion' },
    
    { name: 'Home & Living', slug: 'home-living', level: 0 },
    { name: 'Groceries', slug: 'groceries', level: 1, parent: 'home-living' },
    { name: 'Kitchen', slug: 'kitchen', level: 1, parent: 'home-living' },
    { name: 'Furniture', slug: 'furniture', level: 1, parent: 'home-living' },
    
    { name: 'Books', slug: 'books', level: 0 },
    { name: 'Fiction', slug: 'fiction-books', level: 1, parent: 'books' },
    { name: 'Non-Fiction', slug: 'non-fiction-books', level: 1, parent: 'books' },
    { name: 'Educational', slug: 'educational-books', level: 1, parent: 'books' },
    
    { name: 'Health & Beauty', slug: 'health-beauty', level: 0 },
    { name: 'Skincare', slug: 'skincare', level: 1, parent: 'health-beauty' },
    { name: 'Makeup', slug: 'makeup', level: 1, parent: 'health-beauty' },
    { name: 'Pharmacy', slug: 'pharmacy', level: 1, parent: 'health-beauty' },
    
    { name: 'Sports & Outdoors', slug: 'sports-outdoors', level: 0 },
    { name: 'Fitness', slug: 'fitness', level: 1, parent: 'sports-outdoors' },
    { name: 'Outdoor Recreation', slug: 'outdoor-recreation', level: 1, parent: 'sports-outdoors' },
    
    { name: 'Food & Dining', slug: 'food-dining', level: 0 },
    { name: 'Restaurants', slug: 'restaurants', level: 1, parent: 'food-dining' },
    { name: 'Food Delivery', slug: 'food-delivery', level: 1, parent: 'food-dining' },
    
    { name: 'Travel', slug: 'travel', level: 0 },
    { name: 'Flights', slug: 'flights', level: 1, parent: 'travel' },
    { name: 'Hotels', slug: 'hotels', level: 1, parent: 'travel' },
    { name: 'Packages', slug: 'travel-packages', level: 1, parent: 'travel' },
  ];

  for (const cat of categories) {
    const parent = cat.parent ? await prisma.category.findUnique({
      where: { slug: cat.parent }
    }) : null;

    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        level: cat.level,
        parentId: parent?.id ?? null,
        isActive: true,
      },
    });
    console.log(`Category created: ${cat.name}`);
  }

  console.log('\n✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
