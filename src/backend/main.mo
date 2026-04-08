import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import MixinShoes "mixins/shoes-api";
import MixinDeals "mixins/deals-api";
import MixinCart "mixins/cart-api";
import MixinOrders "mixins/orders-api";
import MixinAdmin "mixins/admin-api";
import ShoeTypes "types/shoes";
import DealTypes "types/deals";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import Common "types/common";
import List "mo:core/List";
import Set "mo:core/Set";
import Time "mo:core/Time";



actor {
  // --- Object storage (required for image blobs) ---
  include MixinObjectStorage();

  // --- Shared state ---
  let shoes = List.empty<ShoeTypes.Shoe>();
  let deals = List.empty<DealTypes.Deal>();
  let cartItems = List.empty<CartTypes.CartItem>();
  let orders = List.empty<OrderTypes.Order>();
  let admins = Set.empty<Common.UserId>();

  // Counter boxes: single-element List<Nat> for mutable counters
  let shoeIdBox = List.singleton<Nat>(1);
  let dealIdBox = List.singleton<Nat>(1);
  let cartItemIdBox = List.singleton<Nat>(1);
  let orderIdBox = List.singleton<Nat>(1);

  // --- Seed sample data on first deploy ---
  var seeded : Bool = false;

  func seedData() {
    if (seeded) return;
    seeded := true;

    let now = Time.now();

    // Helper to build a shoe with custom sizes
    func mkShoeWithSizes(
      name : Text,
      brand : Text,
      category : ShoeTypes.Category,
      shoeType : ShoeTypes.ShoeType,
      description : Text,
      originalPrice : Nat,
      salePrice : Nat,
      discountPercent : Nat,
      availability : ShoeTypes.Availability,
      isFeatured : Bool,
      isDealsOfTheDay : Bool,
      colors : [Text],
      sizes : [ShoeTypes.SizeEntry],
    ) : ShoeTypes.Shoe {
      let currentId = shoeIdBox.at(0);
      let shoe : ShoeTypes.Shoe = {
        id = currentId;
        name;
        brand;
        category;
        shoeType;
        description;
        images = [];
        originalPrice;
        salePrice;
        discountPercent;
        sizes;
        colors;
        availability;
        isFeatured;
        isDealsOfTheDay;
        createdAt = now;
      };
      shoes.add(shoe);
      shoeIdBox.put(0, currentId + 1);
      shoe;
    };

    // Men's standard sizes US 7-14
    let menSizes : [ShoeTypes.SizeEntry] = [
      { size = "US 7"; available = true },
      { size = "US 8"; available = true },
      { size = "US 9"; available = true },
      { size = "US 10"; available = true },
      { size = "US 11"; available = true },
      { size = "US 12"; available = true },
      { size = "US 13"; available = true },
      { size = "US 14"; available = true },
    ];

    // Women's standard sizes US 5-11
    let womenSizes : [ShoeTypes.SizeEntry] = [
      { size = "US 5"; available = true },
      { size = "US 6"; available = true },
      { size = "US 7"; available = true },
      { size = "US 8"; available = true },
      { size = "US 9"; available = true },
      { size = "US 10"; available = true },
      { size = "US 11"; available = true },
    ];

    // Formal UK/EU sizing
    let formalSizes : [ShoeTypes.SizeEntry] = [
      { size = "UK 6 / EU 40"; available = true },
      { size = "UK 7 / EU 41"; available = true },
      { size = "UK 8 / EU 42"; available = true },
      { size = "UK 9 / EU 43"; available = true },
      { size = "UK 10 / EU 44"; available = true },
      { size = "UK 11 / EU 45"; available = true },
    ];

    // Women's formal/heels sizes
    let womenFormalSizes : [ShoeTypes.SizeEntry] = [
      { size = "US 5 / EU 35"; available = true },
      { size = "US 6 / EU 36"; available = true },
      { size = "US 7 / EU 37"; available = true },
      { size = "US 8 / EU 38"; available = true },
      { size = "US 9 / EU 39"; available = true },
      { size = "US 10 / EU 40"; available = true },
    ];

    // Football boot sizes
    let footballSizes : [ShoeTypes.SizeEntry] = [
      { size = "UK 6"; available = true },
      { size = "UK 7"; available = true },
      { size = "UK 8"; available = true },
      { size = "UK 9"; available = true },
      { size = "UK 10"; available = true },
      { size = "UK 11"; available = true },
      { size = "UK 12"; available = true },
    ];

    // Helper using men's sizes by default
    func mkShoe(
      name : Text,
      brand : Text,
      category : ShoeTypes.Category,
      shoeType : ShoeTypes.ShoeType,
      description : Text,
      originalPrice : Nat,
      salePrice : Nat,
      discountPercent : Nat,
      availability : ShoeTypes.Availability,
      isFeatured : Bool,
      isDealsOfTheDay : Bool,
      colors : [Text],
    ) : ShoeTypes.Shoe {
      let sizes : [ShoeTypes.SizeEntry] = [
        { size = "US 7"; available = true },
        { size = "US 8"; available = true },
        { size = "US 9"; available = true },
        { size = "US 10"; available = true },
        { size = "US 11"; available = availability != #OutOfStock },
        { size = "US 12"; available = availability == #InStock },
      ];
      mkShoeWithSizes(name, brand, category, shoeType, description, originalPrice, salePrice, discountPercent, availability, isFeatured, isDealsOfTheDay, colors, sizes);
    };

    // ─── 10 Original Sample Shoes ───────────────────────────────────────────
    ignore mkShoe("Air Max 270", "Nike", #Men, #Running,
      "Iconic Nike Air Max cushioning for all-day comfort. A lifestyle shoe built for the streets.",
      15000, 11999, 20, #InStock, true, true, ["Black/White", "Red/Black"]);

    ignore mkShoe("Ultraboost 23", "Adidas", #Men, #Running,
      "Adidas Ultraboost with responsive BOOST midsole, engineered for elite runners.",
      18000, 12599, 30, #InStock, true, true, ["Core Black", "Cloud White"]);

    ignore mkShoe("Air Force 1 '07", "Nike", #Unisex, #Casual,
      "The Nike Air Force 1 '07 — a classic reborn. Clean lines, timeless style.",
      12000, 9599, 20, #InStock, true, false, ["White", "Black"]);

    ignore mkShoe("Stan Smith", "Adidas", #Unisex, #Casual,
      "The legendary Adidas Stan Smith — minimal design with iconic perforated 3-Stripes.",
      10000, 7999, 20, #InStock, true, false, ["White/Green", "White/Navy"]);

    ignore mkShoe("React Infinity Run 3", "Nike", #Women, #Running,
      "Nike React Infinity Run 3 helps reduce injury and keep you on the run.",
      16000, 11199, 30, #InStock, false, true, ["Pink Blast", "Smoke Grey"]);

    ignore mkShoe("NMD_R1", "Adidas", #Women, #Casual,
      "Future-forward NMD silhouette fused with BOOST cushioning technology.",
      14000, 9799, 30, #LowStock, false, false, ["Core Black", "Pink"]);

    ignore mkShoe("Air Jordan 1 Low", "Nike", #Men, #Sport,
      "A lower-profile take on the Air Jordan 1, offering iconic style at every step.",
      20000, 15999, 20, #InStock, true, false, ["Chicago", "Shadow"]);

    ignore mkShoe("Gazelle Bold", "Adidas", #Women, #Casual,
      "Elevated version of the classic Adidas Gazelle with a chunky platform sole.",
      13000, 9099, 30, #LowStock, false, false, ["Purple", "Sky Blue"]);

    ignore mkShoe("Air Zoom Pegasus 40", "Nike", #Kids, #Running,
      "Nike Zoom Pegasus 40 brings Nike Air to kids with a springy, playful feel.",
      8000, 5599, 30, #InStock, false, false, ["Blue/White", "Green/Black"]);

    ignore mkShoe("Superstar XLG", "Adidas", #Unisex, #Formal,
      "The Adidas Superstar XLG — an oversized twist on the classic shell-toe silhouette.",
      11000, 8799, 20, #OutOfStock, false, false, ["White/Black"]);

    // ─── Women's Running ────────────────────────────────────────────────────
    ignore mkShoeWithSizes("Air Zoom Pegasus 40 Women's", "Nike", #Women, #Running,
      "Engineered for female runners, the Air Zoom Pegasus 40 delivers a smooth, responsive ride with forefoot Zoom Air cushioning.",
      14000, 11199, 20, #InStock, true, true, ["Pink/White", "Black/Volt", "Thunder Blue"],
      womenSizes);

    ignore mkShoeWithSizes("Ultraboost 23 Women's", "Adidas", #Women, #Running,
      "Adidas Ultraboost 23 for women — BOOST energy return with a Primeknit upper that wraps your foot in comfort.",
      18000, 14399, 20, #InStock, true, false, ["Cloud White", "Pulse Lilac", "Core Black"],
      womenSizes);

    ignore mkShoeWithSizes("Ghost 15 Women's", "Brooks", #Women, #Running,
      "The Brooks Ghost 15 delivers ultra-smooth transitions for daily training with BioMoGo DNA cushioning.",
      13000, 10399, 20, #InStock, false, true, ["Peacoat/Illusion", "Black/Pearl", "White/Orchid"],
      womenSizes);

    ignore mkShoeWithSizes("Gel-Nimbus 25 Women's", "ASICS", #Women, #Running,
      "ASICS Gel-Nimbus 25 — maximum cushioning with Gel technology for long-distance comfort.",
      18500, 14799, 20, #InStock, false, false, ["Pale Blue/Pink", "Black/Carrier Grey"],
      womenSizes);

    ignore mkShoeWithSizes("Fresh Foam X 1080 v13 Women's", "New Balance", #Women, #Running,
      "New Balance Fresh Foam X 1080v13 delivers plush, premium cushioning for high-mileage training runs.",
      17000, 13599, 20, #LowStock, true, false, ["Sea Salt/Oyster", "Black/Magnet"],
      womenSizes);

    // ─── Women's Casual / Lifestyle ─────────────────────────────────────────
    ignore mkShoeWithSizes("Air Force 1 '07 Women's", "Nike", #Women, #Casual,
      "The iconic Air Force 1 reimagined for women — clean, minimal, and effortlessly cool.",
      11000, 8799, 20, #InStock, true, false, ["White", "Black", "Pale Pink"],
      womenSizes);

    ignore mkShoeWithSizes("Stan Smith Women's", "Adidas", #Women, #Casual,
      "The Adidas Stan Smith Women's — a timeless tennis-inspired silhouette with a sleek, minimal look.",
      9500, 7599, 20, #InStock, false, false, ["White/Green", "White/Rose Gold"],
      womenSizes);

    ignore mkShoeWithSizes("Old Skool Women's", "Vans", #Women, #Casual,
      "The Vans Old Skool in women's sizing — the iconic side stripe that started it all.",
      8500, 7649, 10, #InStock, false, false, ["Black/White", "True White", "Lavender"],
      womenSizes);

    ignore mkShoeWithSizes("Chuck Taylor All Star Women's", "Converse", #Women, #Casual,
      "The Converse Chuck Taylor All Star — an enduring classic built for self-expression.",
      8000, 6399, 20, #InStock, false, false, ["White", "Black", "Coral"],
      womenSizes);

    // ─── Women's Formal ─────────────────────────────────────────────────────
    ignore mkShoeWithSizes("SoleStyle Elara Pump", "SoleStyle", #Women, #Formal,
      "The SoleStyle Elara — a refined block-heel pump with genuine leather upper and cushioned insole. Versatile enough for the boardroom or evening events.",
      22000, 17599, 20, #InStock, true, false, ["Black", "Nude", "Burgundy"],
      womenFormalSizes);

    ignore mkShoeWithSizes("SoleStyle Vivienne Oxford", "SoleStyle", #Women, #Formal,
      "The Vivienne Oxford for women — a sharp, polished silhouette with brogue detailing and a low block heel. Crafted from premium full-grain leather.",
      25000, 19999, 20, #InStock, false, false, ["Black/Tan", "Cognac"],
      womenFormalSizes);

    ignore mkShoeWithSizes("SoleStyle Serena Stiletto", "SoleStyle", #Women, #Formal,
      "The Serena Stiletto — a statement heel in supple leather with a pointed toe. Elevate any formal look with confidence.",
      28000, 21999, 21, #LowStock, true, true, ["Black", "Ivory", "Deep Red"],
      womenFormalSizes);

    // ─── Women's Training ───────────────────────────────────────────────────
    ignore mkShoeWithSizes("Free Metcon 5 Women's", "Nike", #Women, #Training,
      "Nike Free Metcon 5 for women — flexible forefoot meets a stable heel for versatile gym and HIIT training.",
      13000, 10399, 20, #InStock, false, false, ["Pink/Black", "White/Volt"],
      womenSizes);

    ignore mkShoeWithSizes("Pureboost 23 Women's", "Adidas", #Women, #Training,
      "The Adidas Pureboost 23 delivers BOOST cushioning and a stretchy Primeknit upper for unrestricted movement during workouts.",
      12500, 8749, 30, #InStock, false, true, ["Core Black", "Wonder Quartz"],
      womenSizes);

    // ─── Men's Football ─────────────────────────────────────────────────────
    ignore mkShoeWithSizes("Mercurial Vapor 15 Elite FG", "Nike", #Men, #Football,
      "Nike Mercurial Vapor 15 Elite — built for speed on firm ground. Reactive plate and snug Flyknit upper deliver explosive acceleration.",
      25000, 19999, 20, #InStock, true, true, ["Bright Crimson/Black", "Cobalt Blaze/White"],
      footballSizes);

    ignore mkShoeWithSizes("Predator Accuracy.1 FG", "Adidas", #Men, #Football,
      "Adidas Predator Accuracy.1 — precision engineering for control freaks. Grippy rubber elements provide incredible ball control.",
      24000, 17999, 25, #InStock, true, false, ["Core Black/White", "Team Solar Red"],
      footballSizes);

    ignore mkShoeWithSizes("King Platinum 21 FG", "Puma", #Men, #Football,
      "The Puma King Platinum — a classic football boot updated with K-Touch leather for superior touch and feel.",
      20000, 15999, 20, #LowStock, false, false, ["Black/Gold", "White/Black"],
      footballSizes);

    ignore mkShoeWithSizes("Tiempo Legend 10 Elite FG", "Nike", #Men, #Football,
      "Nike Tiempo Legend 10 Elite — premium kangaroo leather and a contoured last for a glove-like touch on every pass.",
      22000, 17599, 20, #InStock, false, true, ["Natural/Obsidian", "Black/Chrome"],
      footballSizes);

    // ─── Men's Basketball ───────────────────────────────────────────────────
    ignore mkShoeWithSizes("Air Jordan 37", "Nike", #Men, #Basketball,
      "Air Jordan 37 — the latest chapter in Michael Jordan's legacy. Leno-woven upper with Air and string technology for explosive play.",
      30000, 23999, 20, #InStock, true, true, ["University Blue/White", "Black/Infrared"],
      menSizes);

    ignore mkShoeWithSizes("LeBron 21", "Nike", #Men, #Basketball,
      "Nike LeBron 21 — Max Air cushioning and a lightweight upper support LeBron James's most powerful moves.",
      28000, 22399, 20, #InStock, true, false, ["Tahitian/Black/White", "Siren Red"],
      menSizes);

    ignore mkShoeWithSizes("Harden Vol. 8", "Adidas", #Men, #Basketball,
      "Adidas Harden Vol. 8 — BOOST midsole and a wide, stable platform inspired by James Harden's crossover-driven game.",
      22000, 17599, 20, #InStock, false, false, ["Core Black/Gold", "Cloud White"],
      menSizes);

    ignore mkShoeWithSizes("Curry 11 'Unanimous'", "Under Armour", #Men, #Basketball,
      "Under Armour Curry 11 — UA Flow cushioning with exceptional grip and the ankle support Steph Curry demands.",
      20000, 15999, 20, #LowStock, true, true, ["White/Blue", "Black/Gold"],
      menSizes);

    // ─── Men's Tennis ───────────────────────────────────────────────────────
    ignore mkShoeWithSizes("Court Zoom NXT", "Nike", #Men, #Tennis,
      "Nike Court Zoom NXT — multi-directional traction and Zoom Air cushioning for hard-court dominance.",
      16000, 12799, 20, #InStock, false, false, ["White/Black/Volt", "Black/White"],
      menSizes);

    ignore mkShoeWithSizes("Barricade 13 Clay", "Adidas", #Men, #Tennis,
      "Adidas Barricade 13 — the ultimate clay-court weapon. ADITUFF toe wrap and ADIPRENE+ cushioning for aggressive baseliners.",
      17000, 12749, 25, #InStock, false, true, ["Red Clay/Black", "White/Blue"],
      menSizes);

    ignore mkShoeWithSizes("Rush Pro 4.0 Clay", "Wilson", #Men, #Tennis,
      "Wilson Rush Pro 4.0 — R-DST+ cushioning technology and a durable outsole built for relentless clay-court warriors.",
      14000, 11199, 20, #LowStock, false, false, ["Wilson Blue/White", "Black/White"],
      menSizes);

    // ─── Men's Training ─────────────────────────────────────────────────────
    ignore mkShoeWithSizes("Metcon 9", "Nike", #Men, #Training,
      "Nike Metcon 9 — the gold standard for functional fitness. A stable heel platform for heavy lifts, grippy rubber for rope climbs.",
      13000, 10399, 20, #InStock, true, false, ["Black/White", "Volt/Black", "Grey/Blue"],
      menSizes);

    ignore mkShoeWithSizes("Powerlift 5", "Adidas", #Men, #Training,
      "Adidas Powerlift 5 — a raised heel and wide platform make this the go-to weightlifting shoe for powerlifters and Olympic lifters.",
      12000, 8399, 30, #InStock, false, true, ["Core Black", "Cloud White/Navy"],
      menSizes);

    ignore mkShoeWithSizes("Nano X3", "Reebok", #Men, #Training,
      "Reebok Nano X3 — built for box jumps, rope climbs, and sprint workouts. Flexweave upper offers durability and breathability.",
      12500, 9999, 20, #InStock, false, false, ["Core Black/White", "Chalk/Blue"],
      menSizes);

    // ─── Men's Formal ───────────────────────────────────────────────────────
    ignore mkShoeWithSizes("SoleStyle Brogden Oxford", "SoleStyle", #Men, #Formal,
      "The SoleStyle Brogden — a full-brogue Oxford in hand-stitched Scotch grain leather. A cornerstone of any gentleman's wardrobe.",
      35000, 27999, 20, #InStock, true, false, ["Dark Tan", "Black"],
      formalSizes);

    ignore mkShoeWithSizes("SoleStyle Carlton Derby", "SoleStyle", #Men, #Formal,
      "The Carlton Derby — an open-lacing Derby in smooth calf leather. Effortlessly transitional from business meetings to evening dinners.",
      32000, 25599, 20, #InStock, true, true, ["Black", "Dark Brown"],
      formalSizes);

    ignore mkShoeWithSizes("SoleStyle Ashton Loafer", "SoleStyle", #Men, #Formal,
      "The Ashton Penny Loafer — slip-on convenience meets boardroom elegance. Premium suede upper with a leather sole.",
      30000, 22499, 25, #InStock, false, false, ["Cognac Suede", "Midnight Navy Suede"],
      formalSizes);

    ignore mkShoeWithSizes("SoleStyle Duke Monk Strap", "SoleStyle", #Men, #Formal,
      "The Duke Double Monk Strap — bold buckle detailing on a sleek silhouette. A statement of confidence in burnished leather.",
      36000, 28799, 20, #LowStock, true, false, ["Burnished Black", "Cognac"],
      formalSizes);

    ignore mkShoeWithSizes("SoleStyle Regent Chelsea Boot", "SoleStyle", #Men, #Formal,
      "The Regent Chelsea Boot — a sleek elastic-sided boot in smooth grain leather. Polished for formal occasions, versatile for smart casual.",
      38000, 30399, 20, #InStock, true, true, ["Black", "Dark Brown"],
      formalSizes);

    // ─── Hiking ─────────────────────────────────────────────────────────────
    ignore mkShoeWithSizes("Terrex Free Hiker 2 GTX", "Adidas", #Unisex, #Hiking,
      "Adidas Terrex Free Hiker 2 GTX — GORE-TEX waterproofing and BOOST midsole cushioning for multi-day trail adventures.",
      22000, 17599, 20, #InStock, true, true, ["Grey Six/Carbon", "Impact Orange/Black"],
      menSizes);

    ignore mkShoeWithSizes("Air Zoom Terra Kiger 9", "Nike", #Men, #Hiking,
      "Nike Air Zoom Terra Kiger 9 — rugged trail running shoe with Zoom Air cushioning and multi-directional lugs for aggressive terrain.",
      17000, 13599, 20, #InStock, false, false, ["Khaki/Sequoia", "Black/Anthracite"],
      menSizes);

    ignore mkShoeWithSizes("Speedgoat 5 GORE-TEX", "HOKA", #Unisex, #Hiking,
      "HOKA Speedgoat 5 GORE-TEX — maximum cushioning and Vibram Megagrip outsole for confident hiking on wet, technical trails.",
      21000, 16799, 20, #LowStock, true, false, ["Thyme/Radiant Yellow", "Black/Black"],
      menSizes);

    // Seed 2 active deals
    let dealId1 = dealIdBox.at(0);
    let deal1 : DealTypes.Deal = {
      id = dealId1;
      shoeId = 1; // Air Max 270
      discountPercent = 20;
      startTime = now - 3_600_000_000_000; // started 1h ago
      endTime = now + 86_400_000_000_000;  // ends in 24h
      isActive = true;
    };
    deals.add(deal1);
    dealIdBox.put(0, dealId1 + 1);

    let dealId2 = dealIdBox.at(0);
    let deal2 : DealTypes.Deal = {
      id = dealId2;
      shoeId = 2; // Ultraboost 23
      discountPercent = 30;
      startTime = now - 3_600_000_000_000;
      endTime = now + 86_400_000_000_000;
      isActive = true;
    };
    deals.add(deal2);
    dealIdBox.put(0, dealId2 + 1);
  };

  seedData();

  // --- Mixins ---
  include MixinAdmin(admins);
  include MixinShoes(shoes, admins, shoeIdBox);
  include MixinDeals(deals, admins, dealIdBox);
  include MixinCart(cartItems, cartItemIdBox);
  include MixinOrders(orders, cartItems, shoes, admins, orderIdBox);
};
