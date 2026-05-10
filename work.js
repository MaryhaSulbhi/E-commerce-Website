// Product database with 51 realistic products
const products = [
  // FASHION - FOOTWEAR
  { id: 1, name: 'Premium Running Shoes', price: 89.99, image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Professional running shoes with advanced cushioning technology and breathable mesh upper. Perfect for marathons and daily training.', category: 'fashion', rating: 4.7, reviews: 342, stock: 45, badge: 'bestseller', sku: 'RSH-001' },
  { id: 2, name: 'Casual Sneakers White', price: 54.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Minimalist white sneakers perfect for casual wear. Comfortable all-day shoe with durable rubber sole.', category: 'fashion', rating: 4.5, reviews: 218, stock: 67, badge: 'new', sku: 'CSN-001' },
  { id: 3, name: 'Formal Leather Shoes', price: 129.99, image: 'https://images.pexels.com/photos/3833517/pexels-photo-3833517.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Premium genuine leather formal shoes. Elegant design suitable for business meetings and formal occasions.', category: 'fashion', rating: 4.8, reviews: 156, stock: 32, badge: 'premium', sku: 'FLS-001' },
  { id: 4, name: 'Sports Sandals', price: 39.99, image: 'https://images.pexels.com/photos/1374496/pexels-photo-1374496.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Lightweight sports sandals with adjustable straps. Ideal for beach and outdoor activities.', category: 'fashion', rating: 4.3, reviews: 145, stock: 89, badge: null, sku: 'SPS-001' },

  // FASHION - TOPS
  { id: 5, name: "Men's Cotton T-Shirt", price: 19.99, image: 'https://images.pexels.com/photos/3649765/pexels-photo-3649765.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: '100% cotton premium t-shirt. Available in 8 colors. Comfortable and durable for everyday wear.', category: 'fashion', rating: 4.6, reviews: 523, stock: 156, badge: 'bestseller', sku: 'TSH-001' },
  { id: 6, name: 'Casual Polo Shirt', price: 34.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Classic polo shirt with embroidered logo. Perfect for casual outings and weekend wear.', category: 'fashion', rating: 4.4, reviews: 267, stock: 78, badge: null, sku: 'PLS-001' },
  { id: 7, name: 'Thermal Full Sleeve', price: 29.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Warm thermal full sleeve shirt. Perfect for winter season and cold climates.', category: 'fashion', rating: 4.7, reviews: 189, stock: 43, badge: 'new', sku: 'TFS-001' },
  { id: 8, name: 'Designer Brand T-Shirt', price: 64.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Premium designer t-shirt with unique graphic print. Limited edition collection.', category: 'fashion', rating: 4.9, reviews: 312, stock: 28, badge: 'premium', sku: 'DBS-001' },

  // FASHION - BOTTOMS
  { id: 9, name: 'Classic Blue Jeans', price: 59.99, image: 'https://media.istockphoto.com/photos/folded-blue-jeans-on-a-white-background-modern-casual-clothing-flat-picture-id1281304280', description: 'Timeless blue denim jeans. Comfortable fit with stretch fabric technology. Available in multiple sizes.', category: 'fashion', rating: 4.8, reviews: 634, stock: 95, badge: 'bestseller', sku: 'DJN-001' },
  { id: 10, name: 'Black Formal Trousers', price: 74.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Premium formal black trousers. Perfect for office and formal occasions. Wrinkle-resistant fabric.', category: 'fashion', rating: 4.7, reviews: 278, stock: 52, badge: null, sku: 'FTR-001' },
  { id: 11, name: 'Chino Shorts', price: 34.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Comfortable chino shorts perfect for summer. Available in 5 colors. Breathable cotton blend.', category: 'fashion', rating: 4.5, reviews: 201, stock: 67, badge: 'new', sku: 'CHS-001' },
  { id: 12, name: 'Cargo Pants', price: 54.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Durable cargo pants with multiple pockets. Ideal for outdoor and casual wear.', category: 'fashion', rating: 4.4, reviews: 167, stock: 41, badge: null, sku: 'CRG-001' },

  // FASHION - OUTERWEAR
  { id: 13, name: 'Cozy Hoodie Sweatshirt', price: 49.99, image: 'https://images.pexels.com/photos/4295985/pexels-photo-4295985.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: 'Warm and comfortable hoodie with kangaroo pocket. Soft fleece lining for maximum comfort.', category: 'fashion', rating: 4.7, reviews: 445, stock: 78, badge: 'bestseller', sku: 'HDY-001' },
  { id: 14, name: 'Winter Jacket', price: 119.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Insulated winter jacket with waterproof outer shell. Keep warm in extreme cold conditions.', category: 'fashion', rating: 4.8, reviews: 289, stock: 35, badge: 'premium', sku: 'WJK-001' },
  { id: 15, name: 'Denim Jacket', price: 64.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Classic denim jacket with button closure. Versatile piece for any wardrobe.', category: 'fashion', rating: 4.6, reviews: 198, stock: 49, badge: null, sku: 'DJK-001' },

  // FASHION - TRADITIONAL
  { id: 16, name: 'Traditional Saree', price: 79.99, image: 'https://media.istockphoto.com/photos/hand-of-a-lady-selecting-yellow-colored-saree-in-a-shop-picture-id1301740530', description: 'Beautiful traditional saree with intricate embroidery. Perfect for special occasions and festivals.', category: 'fashion', rating: 4.7, reviews: 267, stock: 28, badge: 'bestseller', sku: 'SAR-001' },
  { id: 17, name: 'Elegant Kurti', price: 49.99, image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Traditional kurti with modern design. Comfortable and stylish for casual and semi-formal wear.', category: 'fashion', rating: 4.5, reviews: 189, stock: 56, badge: 'new', sku: 'KRT-001' },

  // ELECTRONICS - PHONES
  { id: 18, name: 'SmartPhone Pro Max', price: 899.99, image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '6.7" display, 5G, 12MP camera, 256GB storage. Latest flagship smartphone with premium features.', category: 'electronics', rating: 4.8, reviews: 892, stock: 23, badge: 'premium', sku: 'SMT-001' },
  { id: 19, name: 'Budget Smartphone', price: 199.99, image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '6.1" display, 4G LTE, 13MP camera, 64GB storage. Best value smartphone for budget conscious buyers.', category: 'electronics', rating: 4.4, reviews: 567, stock: 87, badge: 'bestseller', sku: 'BDS-001' },
  { id: 20, name: 'Gaming Smartphone', price: 649.99, image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'High refresh rate 120Hz display, powerful processor, advanced cooling system for gaming.', category: 'electronics', rating: 4.9, reviews: 456, stock: 34, badge: 'new', sku: 'GSM-001' },

  // ELECTRONICS - LAPTOPS
  { id: 21, name: 'Ultrabook Laptop', price: 1299.99, image: 'https://images.pexels.com/photos/2659939/pexels-photo-2659939.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: '13.3" FHD display, Intel i7, 16GB RAM, 512GB SSD. Ultra-thin and portable for professionals.', category: 'electronics', rating: 4.8, reviews: 345, stock: 18, badge: 'premium', sku: 'ULB-001' },
  { id: 22, name: 'Gaming Laptop', price: 1799.99, image: 'https://images.pexels.com/photos/2659939/pexels-photo-2659939.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: '17" 144Hz display, RTX 3080, Intel i9, 32GB RAM, 1TB SSD. Ultimate gaming powerhouse.', category: 'electronics', rating: 4.9, reviews: 289, stock: 12, badge: 'premium', sku: 'GML-001' },
  { id: 23, name: 'Budget Laptop', price: 399.99, image: 'https://images.pexels.com/photos/2659939/pexels-photo-2659939.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: '15.6" display, AMD Ryzen 5, 8GB RAM, 256GB SSD. Perfect for students and basic computing.', category: 'electronics', rating: 4.3, reviews: 412, stock: 56, badge: 'bestseller', sku: 'BDL-001' },

  // ELECTRONICS - AUDIO
  { id: 24, name: 'Wireless Earbuds Pro', price: 149.99, image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Noise cancellation, 8-hour battery, premium sound quality. Water-resistant design.', category: 'electronics', rating: 4.7, reviews: 678, stock: 134, badge: 'bestseller', sku: 'WEB-001' },
  { id: 25, name: 'Over-Ear Headphones', price: 199.99, image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '40-hour battery, active noise cancellation, comfortable padding. Studio-quality sound.', category: 'electronics', rating: 4.8, reviews: 523, stock: 89, badge: 'premium', sku: 'OEH-001' },
  { id: 26, name: 'Bluetooth Speaker', price: 79.99, image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Portable speaker with 360° sound. Waterproof and 12-hour battery life.', category: 'electronics', rating: 4.5, reviews: 401, stock: 112, badge: 'new', sku: 'BTS-001' },

  // ELECTRONICS - TABLETS & ACCESSORIES
  { id: 27, name: 'Tablet 10 inch', price: 349.99, image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '10" HD display, 128GB storage, stylus included. Perfect for drawing and productivity.', category: 'electronics', rating: 4.6, reviews: 267, stock: 45, badge: 'new', sku: 'TAB-001' },
  { id: 28, name: 'USB-C Hub', price: 44.99, image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '7-in-1 hub with HDMI, USB, SD card reader. Essential for modern laptops.', category: 'electronics', rating: 4.4, reviews: 189, stock: 187, badge: null, sku: 'HUB-001' },

  // HOME & LIVING - KITCHEN
  { id: 29, name: 'Coffee Maker Pro', price: 89.99, image: 'https://media.istockphoto.com/photos/black-coffee-maker-with-green-led-lights-picture-id177395430', description: 'Programmable coffee maker with thermal carafe. Makes 12 cups. Auto shut-off feature.', category: 'home', rating: 4.6, reviews: 234, stock: 42, badge: null, sku: 'CFM-001' },
  { id: 30, name: 'Microwave Oven', price: 119.99, image: 'https://media.istockphoto.com/photos/modern-kitchen-microwave-oven-picture-id1144960519', description: '1000W power, 25L capacity. Multiple cooking modes with digital timer.', category: 'home', rating: 4.5, reviews: 312, stock: 28, badge: 'bestseller', sku: 'MWO-001' },
  { id: 31, name: 'Blender Mixer', price: 64.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '1500W motor, 5 speed settings. Perfect for smoothies and soups. Glass jug capacity.', category: 'home', rating: 4.7, reviews: 267, stock: 56, badge: 'new', sku: 'BLM-001' },
  { id: 32, name: 'Dinner Set 32 Pieces', price: 79.99, image: 'https://media.istockphoto.com/photos/vintage-plates-with-silver-teaspoons-picture-id184363070', description: 'Complete dinner set with plates, bowls, cups and cutlery. Microwave and dishwasher safe.', category: 'home', rating: 4.6, reviews: 198, stock: 34, badge: null, sku: 'DIN-001' },
  { id: 33, name: 'Cookware Set 10 Pieces', price: 149.99, image: 'https://images.pexels.com/photos/3407857/pexels-photo-3407857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Non-stick cookware with lids. Stainless steel handles. Suitable for all stovetops.', category: 'home', rating: 4.8, reviews: 345, stock: 23, badge: 'premium', sku: 'CWS-001' },

  // HOME & LIVING - BEDROOM
  { id: 34, name: 'Queen Size Bed Frame', price: 399.99, image: 'https://images.pexels.com/photos/6606354/pexels-photo-6606354.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: 'Solid wood bed frame with storage drawers. Fits standard queen mattress. Assembly required.', category: 'home', rating: 4.7, reviews: 287, stock: 15, badge: null, sku: 'BED-001' },
  { id: 35, name: 'Pillow Set (2 pieces)', price: 54.99, image: 'https://images.pexels.com/photos/6606354/pexels-photo-6606354.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: 'Memory foam pillows with cooling gel. Hypoallergenic and machine washable.', category: 'home', rating: 4.8, reviews: 512, stock: 89, badge: 'bestseller', sku: 'PIL-001' },
  { id: 36, name: 'Cotton Bedsheet Set', price: 34.99, image: 'https://images.pexels.com/photos/6606354/pexels-photo-6606354.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: '100% cotton bedsheet set with 2 pillowcases. Soft and breathable. Easy care.', category: 'home', rating: 4.6, reviews: 423, stock: 76, badge: 'new', sku: 'BDS-001' },
  { id: 37, name: 'Warm Blanket', price: 44.99, image: 'https://images.pexels.com/photos/6463348/pexels-photo-6463348.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500', description: 'Thick wool blanket for cold winters. Machine washable. Available in multiple colors.', category: 'home', rating: 4.7, reviews: 356, stock: 67, badge: null, sku: 'BLK-001' },

  // HOME & LIVING - APPLIANCES
  { id: 38, name: 'Washing Machine 7kg', price: 299.99, image: 'https://images.pexels.com/photos/5816934/pexels-photo-5816934.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Fully automatic front-load washing machine. 10 wash programs. Energy efficient.', category: 'home', rating: 4.8, reviews: 478, stock: 18, badge: 'bestseller', sku: 'WSM-001' },
  { id: 39, name: 'Air Conditioner 1.5 Ton', price: 349.99, image: 'https://media.istockphoto.com/photos/woman-turning-on-air-conditioner-picture-id1325708905', description: '5-star energy rating, cooling capacity 1.5 ton. Smart temperature control and sleep mode.', category: 'home', rating: 4.6, reviews: 289, stock: 12, badge: 'premium', sku: 'ACU-001' },
  { id: 40, name: 'Refrigerator 350L', price: 449.99, image: 'https://images.pexels.com/photos/2869051/pexels-photo-2869051.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Double door refrigerator with frost-free freezer. Digital temperature control.', category: 'home', rating: 4.7, reviews: 334, stock: 9, badge: null, sku: 'REF-001' },

  // ACCESSORIES - WATCHES
  { id: 41, name: 'Analog Wrist Watch', price: 89.99, image: 'https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Elegant analog watch with leather strap. Water-resistant up to 50m. Date display.', category: 'accessories', rating: 4.7, reviews: 267, stock: 56, badge: 'bestseller', sku: 'WTC-001' },
  { id: 42, name: 'Smart Watch Pro', price: 249.99, image: 'https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Heart rate monitor, sleep tracking, 7-day battery. Touch screen AMOLED display.', category: 'accessories', rating: 4.8, reviews: 512, stock: 45, badge: 'premium', sku: 'SMW-001' },
  { id: 43, name: 'Sports Watch Digital', price: 79.99, image: 'https://images.pexels.com/photos/8839887/pexels-photo-8839887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Stopwatch, alarm, dual time display. Shockproof and waterproof design.', category: 'accessories', rating: 4.5, reviews: 198, stock: 78, badge: 'new', sku: 'SPW-001' },

  // ACCESSORIES - BAGS
  { id: 44, name: 'Leather Shoulder Bag', price: 99.99, image: 'https://images.pexels.com/photos/4339598/pexels-photo-4339598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Premium genuine leather bag. Multiple compartments for organization. Adjustable strap.', category: 'accessories', rating: 4.8, reviews: 345, stock: 34, badge: 'premium', sku: 'LBG-001' },
  { id: 45, name: 'Laptop Backpack', price: 64.99, image: 'https://images.pexels.com/photos/4339598/pexels-photo-4339598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Water-resistant backpack with dedicated laptop compartment. USB charging port.', category: 'accessories', rating: 4.6, reviews: 267, stock: 89, badge: 'new', sku: 'LBK-001' },
  { id: 46, name: 'Travel Trolley Bag', price: 129.99, image: 'https://images.pexels.com/photos/4339598/pexels-photo-4339598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '56L capacity, TSA approved lock, 360° wheels. Lightweight and durable.', category: 'accessories', rating: 4.7, reviews: 289, stock: 23, badge: null, sku: 'TRB-001' },

  // ACCESSORIES - OTHERS
  { id: 47, name: 'Sunglasses UV Protection', price: 49.99, image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: '100% UV protection. Polarized lenses. Multiple styles available.', category: 'accessories', rating: 4.6, reviews: 234, stock: 134, badge: 'bestseller', sku: 'SGS-001' },
  { id: 48, name: 'Wallet Leather', price: 39.99, image: 'https://images.pexels.com/photos/4339598/pexels-photo-4339598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Genuine leather wallet with RFID blocking. Multiple card slots and cash compartment.', category: 'accessories', rating: 4.5, reviews: 178, stock: 98, badge: null, sku: 'WLT-001' },
  { id: 49, name: 'Best Selling Book Set', price: 34.99, image: 'https://images.pexels.com/photos/5834/nature-grass-leaf-green.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Set of 3 popular novels. Hardcover edition. Perfect for book lovers.', category: 'accessories', rating: 4.7, reviews: 289, stock: 67, badge: 'new', sku: 'BKS-001' },
  { id: 50, name: 'Fitness Tracker Band', price: 59.99, image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Track steps, calories, heart rate. 10-day battery. Waterproof design.', category: 'accessories', rating: 4.8, reviews: 412, stock: 112, badge: 'bestseller', sku: 'FTB-001' },
  { id: 51, name: 'Power Bank 20000mAh', price: 44.99, image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', description: 'Fast charging with dual USB ports. LED display shows remaining battery. Compact design.', category: 'accessories', rating: 4.6, reviews: 567, stock: 156, badge: 'bestseller', sku: 'PBK-001' }
];

products.push(
  { id: 52, name: 'Tailored Linen Blazer', price: 139.99, image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Breathable linen blend blazer with structured shoulders and a polished warm-weather fit.', category: 'fashion', rating: 4.8, reviews: 216, stock: 26, badge: 'new', sku: 'TLB-001' },
  { id: 53, name: 'Ribbed Knit Midi Dress', price: 84.99, image: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Soft ribbed knit dress with a refined silhouette for office days and evening plans.', category: 'fashion', rating: 4.7, reviews: 184, stock: 38, badge: 'bestseller', sku: 'RMD-001' },
  { id: 54, name: 'Performance Training Tee', price: 32.99, image: 'https://images.pexels.com/photos/6311662/pexels-photo-6311662.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Moisture-wicking training tee with four-way stretch and anti-odor finish.', category: 'fitness', rating: 4.6, reviews: 349, stock: 104, badge: 'new', sku: 'PTT-001' },
  { id: 55, name: 'Yoga Mat Pro 6mm', price: 58.99, image: 'https://images.pexels.com/photos/3822191/pexels-photo-3822191.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Dense non-slip mat with alignment marks, carrying strap and closed-cell surface.', category: 'fitness', rating: 4.8, reviews: 492, stock: 86, badge: 'bestseller', sku: 'YMP-001' },
  { id: 56, name: 'Adjustable Dumbbell Pair', price: 229.99, image: 'https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Space-saving dumbbell pair adjustable from 5 to 52.5 lb for strength workouts at home.', category: 'fitness', rating: 4.9, reviews: 271, stock: 19, badge: 'premium', sku: 'ADB-001' },
  { id: 57, name: 'Smart Air Purifier', price: 189.99, image: 'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'HEPA filtration, air quality sensor and app controls for bedrooms and living rooms.', category: 'home', rating: 4.7, reviews: 381, stock: 31, badge: 'bestseller', sku: 'SAP-001' },
  { id: 58, name: 'Ceramic Table Lamp', price: 74.99, image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Hand-finished ceramic lamp with linen shade and warm ambient light.', category: 'home', rating: 4.5, reviews: 143, stock: 42, badge: null, sku: 'CTL-001' },
  { id: 59, name: 'Organic Cotton Towel Set', price: 68.99, image: 'https://images.pexels.com/photos/4210379/pexels-photo-4210379.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Six-piece towel set made from plush organic cotton with quick-dry loops.', category: 'home', rating: 4.7, reviews: 318, stock: 64, badge: 'new', sku: 'OTS-001' },
  { id: 60, name: '4K Action Camera', price: 279.99, image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Waterproof action camera with 4K video, stabilization and accessory mount kit.', category: 'electronics', rating: 4.6, reviews: 257, stock: 29, badge: 'new', sku: 'ACT-001' },
  { id: 61, name: 'Mechanical Keyboard', price: 119.99, image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Hot-swappable mechanical keyboard with tactile switches and white backlighting.', category: 'electronics', rating: 4.8, reviews: 672, stock: 73, badge: 'bestseller', sku: 'MKB-001' },
  { id: 62, name: '27-inch 4K Monitor', price: 429.99, image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Color-accurate 4K monitor with USB-C charging and slim ergonomic stand.', category: 'electronics', rating: 4.9, reviews: 341, stock: 22, badge: 'premium', sku: 'MON-001' },
  { id: 63, name: 'Daily Hydrating Serum', price: 36.99, image: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Lightweight hyaluronic serum that layers cleanly under moisturizer and SPF.', category: 'beauty', rating: 4.7, reviews: 529, stock: 118, badge: 'bestseller', sku: 'DHS-001' },
  { id: 64, name: 'Matte Lip Color Trio', price: 28.99, image: 'https://images.pexels.com/photos/3373746/pexels-photo-3373746.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Three long-wear matte shades with comfortable pigment and precise applicators.', category: 'beauty', rating: 4.5, reviews: 246, stock: 92, badge: 'new', sku: 'MLC-001' },
  { id: 65, name: 'Grooming Kit Deluxe', price: 79.99, image: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Rechargeable trimmer kit with precision guards, travel case and detail attachments.', category: 'beauty', rating: 4.8, reviews: 404, stock: 58, badge: 'premium', sku: 'GKD-001' },
  { id: 66, name: 'Carry-On Spinner Suitcase', price: 159.99, image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Hard-shell carry-on with silent spinner wheels, compression panel and TSA lock.', category: 'accessories', rating: 4.7, reviews: 377, stock: 36, badge: 'bestseller', sku: 'COS-001' },
  { id: 67, name: 'RFID Passport Organizer', price: 34.99, image: 'https://images.pexels.com/photos/7235898/pexels-photo-7235898.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Slim travel organizer with RFID lining, ticket pocket and pen loop.', category: 'accessories', rating: 4.6, reviews: 211, stock: 101, badge: null, sku: 'RPO-001' },
  { id: 68, name: 'Minimal Gold Hoop Earrings', price: 44.99, image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Lightweight gold-plated hoops with secure hinge closure and everyday polish.', category: 'accessories', rating: 4.7, reviews: 165, stock: 76, badge: 'new', sku: 'GHE-001' },
  { id: 69, name: 'Ergonomic Office Chair', price: 249.99, image: 'https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Adjustable lumbar support, breathable mesh back and smooth recline for long workdays.', category: 'home', rating: 4.8, reviews: 438, stock: 24, badge: 'premium', sku: 'EOC-001' },
  { id: 70, name: 'Cordless Stick Vacuum', price: 219.99, image: 'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Lightweight cordless vacuum with two power modes and washable HEPA filter.', category: 'home', rating: 4.6, reviews: 286, stock: 33, badge: 'new', sku: 'CSV-001' },
  { id: 71, name: 'Smart LED Desk Light', price: 59.99, image: 'https://images.pexels.com/photos/4792729/pexels-photo-4792729.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Dimmable desk light with color temperature presets and wireless charging pad.', category: 'electronics', rating: 4.5, reviews: 192, stock: 69, badge: null, sku: 'SDL-001' },
  { id: 72, name: 'Weekend Canvas Duffel', price: 89.99, image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Durable waxed canvas duffel with leather trims and a separate shoe compartment.', category: 'accessories', rating: 4.8, reviews: 244, stock: 47, badge: 'bestseller', sku: 'WCD-001' },
  { id: 73, name: 'Clean Mineral Sunscreen SPF 50', price: 24.99, image: 'https://images.pexels.com/photos/6621467/pexels-photo-6621467.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Non-greasy mineral SPF with a sheer finish for daily face and neck protection.', category: 'beauty', rating: 4.6, reviews: 389, stock: 130, badge: null, sku: 'SPF-001' },
  { id: 74, name: 'Resistance Band Set', price: 29.99, image: 'https://images.pexels.com/photos/4498606/pexels-photo-4498606.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Five latex resistance bands with door anchor, handles and compact storage pouch.', category: 'fitness', rating: 4.7, reviews: 611, stock: 144, badge: 'bestseller', sku: 'RBS-001' },
  { id: 75, name: 'Insulated Stainless Bottle', price: 31.99, image: 'https://images.pexels.com/photos/1188649/pexels-photo-1188649.jpeg?auto=compress&cs=tinysrgb&w=900', description: 'Double-wall stainless bottle that keeps drinks cold for 24 hours or hot for 12.', category: 'fitness', rating: 4.8, reviews: 557, stock: 121, badge: 'new', sku: 'ISB-001' }
);

// Shopping cart
let cart = [];

// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const closeMenu = document.querySelector('.close-menu');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const productsGrid = document.getElementById('productsGrid');
const categorySelect = document.getElementById('categorySelect');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const resetFilter = document.getElementById('resetFilter');
const noProducts = document.getElementById('noProducts');
const searchInput = document.getElementById('searchInput');
const notification = document.getElementById('notification');
const contactForm = document.getElementById('contactForm');
const sortSelect = document.getElementById('sortSelect');
const resultCount = document.getElementById('resultCount');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize
function init() {
  displayProducts(sortProducts(products));
  createSliderDots();
  setupEventListeners();
  setupRevealAnimations();
  loadCart();
}

// Display products
function displayProducts(productsToDisplay) {
  if (productsToDisplay.length === 0) {
    productsGrid.innerHTML = '';
    noProducts.style.display = 'block';
    if (resultCount) resultCount.textContent = 'No matching products';
    return;
  }

  noProducts.style.display = 'none';
  if (resultCount) {
    resultCount.textContent = `Showing ${productsToDisplay.length} of ${products.length} products`;
  }

  productsGrid.innerHTML = productsToDisplay.map((product, index) => `
    <div class="product-card" style="animation-delay:${Math.min(index * 35, 420)}ms">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <div class="product-meta">
          ${product.badge ? `<span class="product-badge">${formatBadge(product.badge)}</span>` : ''}
          <span class="stock-pill">${product.stock > 30 ? 'In stock' : 'Low stock'}</span>
        </div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${getStars(product.rating)}</span>
          <span class="rating-count">${product.rating.toFixed(1)} (${product.reviews})</span>
        </div>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <p class="product-description">${product.description}</p>
        <div class="product-actions">
          <button class="add-to-cart-btn" onclick="addToCartById(${product.id})">Add to Cart</button>
          <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCartById(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  addToCart(product.id, product.name, product.price, product.image);
}

function formatBadge(badge) {
  return badge.replace('-', ' ');
}

// Get star rating display
function getStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '★'.repeat(fullStars);
  if (hasHalfStar) stars += '☆';
  return stars;
}

// Toggle favorite
function toggleFavorite(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
}

// Add to cart
function addToCart(id, name, price, image) {
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ id, name, price, image, quantity: 1 });
  }
  
  saveCart();
  updateCartUI();
  showNotification(`${name} added to cart!`);
}

// Remove from cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

// Update quantity
function updateQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

// Update cart UI
function updateCartUI() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartItems = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    cartSummary.style.display = 'none';
    checkoutBtn.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          <div class="cart-item-controls">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
          </div>
        </div>
      </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 75 ? 0 : 5;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    cartSummary.style.display = 'block';
    checkoutBtn.style.display = 'block';
  }
}

// Filter products
function filterProducts() {
  const category = categorySelect.value;
  const maxPrice = parseFloat(priceRange.value);
  const searchTerm = searchInput.value.toLowerCase();
  
  const filtered = products.filter(product => {
    const matchCategory = !category || product.category === category;
    const matchPrice = product.price <= maxPrice;
    const matchSearch = product.name.toLowerCase().includes(searchTerm) || 
                       product.description.toLowerCase().includes(searchTerm) ||
                       product.category.toLowerCase().includes(searchTerm);
    return matchCategory && matchPrice && matchSearch;
  });
  
  displayProducts(sortProducts(filtered));
}

function sortProducts(productList) {
  const sorted = [...productList];
  const sortBy = sortSelect ? sortSelect.value : 'featured';

  if (sortBy === 'price-low') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else {
    sorted.sort((a, b) => {
      const badgeWeight = { bestseller: 3, premium: 2, new: 1 };
      return (badgeWeight[b.badge] || 0) - (badgeWeight[a.badge] || 0) || b.reviews - a.reviews;
    });
  }

  return sorted;
}

// Setup slider dots
function createSliderDots() {
  const dotsContainer = document.getElementById('sliderDots');
  const imgCount = document.querySelectorAll('.img-slider img').length;
  let html = '';
  for (let i = 0; i < imgCount; i++) {
    html += `<span class="${i === 0 ? 'active' : ''}"></span>`;
  }
  dotsContainer.innerHTML = html;
  updateSliderDots(0);
  let activeSlide = 0;
  setInterval(() => {
    activeSlide = (activeSlide + 1) % imgCount;
    updateSliderDots(activeSlide);
  }, 4800);
}

function updateSliderDots(activeIndex = 0) {
  const dots = document.querySelectorAll('.slider-dots span');
  
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === activeIndex);
  });
}

// Show notification
function showNotification(message) {
  notification.textContent = message;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 3000);
}

// Save and load cart
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem('cart');
  if (saved) {
    cart = JSON.parse(saved);
    updateCartUI();
  }
}

// Setup event listeners
function setupEventListeners() {
  // Menu toggle
  menuToggle.addEventListener('click', () => menu.classList.add('active'));
  closeMenu.addEventListener('click', () => menu.classList.remove('active'));
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('active'));
  });

  // Cart
  cartBtn.addEventListener('click', () => cartModal.classList.add('show'));
  closeCart.addEventListener('click', () => cartModal.classList.remove('show'));
  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('show');
  });

  // Filters
  categorySelect.addEventListener('change', filterProducts);
  if (sortSelect) sortSelect.addEventListener('change', filterProducts);
  priceRange.addEventListener('input', (e) => {
    priceValue.textContent = e.target.value;
    filterProducts();
  });
  resetFilter.addEventListener('click', () => {
    categorySelect.value = '';
    priceRange.value = '2000';
    priceValue.textContent = '2000';
    if (sortSelect) sortSelect.value = 'featured';
    searchInput.value = '';
    displayProducts(sortProducts(products));
  });
  
  searchInput.addEventListener('input', filterProducts);
  document.querySelector('.search-btn').addEventListener('click', filterProducts);

  document.querySelectorAll('[data-category-link]').forEach(link => {
    link.addEventListener('click', () => {
      categorySelect.value = link.dataset.categoryLink;
      filterProducts();
    });
  });

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    showNotification('Proceeding to checkout...');
    // Add checkout logic here
  });

  // Contact form
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Message sent successfully!');
    contactForm.reset();
  });

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('You are on the list. Welcome to ShoPperZ.');
      newsletterForm.reset();
    });
  }
}

function setupRevealAnimations() {
  const revealTargets = document.querySelectorAll('.trust-item, .collection-card, .feature, .contact-form, .newsletter-content');
  revealTargets.forEach(target => target.classList.add('reveal-on-scroll'));

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach(target => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealTargets.forEach(target => observer.observe(target));
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
