import Types "../types/shoes";
import Common "../types/common";
import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";

module {
  public func listShoes(shoes : List.List<Types.Shoe>) : [Types.Shoe] {
    shoes.toArray();
  };

  public func getShoe(shoes : List.List<Types.Shoe>, id : Common.ShoeId) : ?Types.Shoe {
    shoes.find(func(s) { s.id == id });
  };

  public func addShoe(
    shoes : List.List<Types.Shoe>,
    nextId : Nat,
    input : Types.ShoeInput,
  ) : Types.Shoe {
    let shoe : Types.Shoe = {
      id = nextId;
      name = input.name;
      brand = input.brand;
      category = input.category;
      shoeType = input.shoeType;
      description = input.description;
      images = input.images;
      originalPrice = input.originalPrice;
      salePrice = input.salePrice;
      discountPercent = input.discountPercent;
      sizes = input.sizes;
      colors = input.colors;
      availability = input.availability;
      isFeatured = input.isFeatured;
      isDealsOfTheDay = input.isDealsOfTheDay;
      createdAt = Time.now();
    };
    shoes.add(shoe);
    shoe;
  };

  public func updateShoe(
    shoes : List.List<Types.Shoe>,
    id : Common.ShoeId,
    input : Types.ShoeInput,
  ) : ?Types.Shoe {
    var updated : ?Types.Shoe = null;
    shoes.mapInPlace(
      func(s) {
        if (s.id == id) {
          let u : Types.Shoe = {
            id = s.id;
            name = input.name;
            brand = input.brand;
            category = input.category;
            shoeType = input.shoeType;
            description = input.description;
            images = input.images;
            originalPrice = input.originalPrice;
            salePrice = input.salePrice;
            discountPercent = input.discountPercent;
            sizes = input.sizes;
            colors = input.colors;
            availability = input.availability;
            isFeatured = input.isFeatured;
            isDealsOfTheDay = input.isDealsOfTheDay;
            createdAt = s.createdAt;
          };
          updated := ?u;
          u;
        } else { s };
      }
    );
    updated;
  };

  public func deleteShoe(shoes : List.List<Types.Shoe>, id : Common.ShoeId) : Bool {
    let sizeBefore = shoes.size();
    let filtered = shoes.filter(func(s) { s.id != id });
    shoes.clear();
    shoes.append(filtered);
    shoes.size() < sizeBefore;
  };

  public func listByCategory(
    shoes : List.List<Types.Shoe>,
    category : Types.Category,
  ) : [Types.Shoe] {
    shoes.filter(func(s) { s.category == category }).toArray();
  };

  public func listByType(
    shoes : List.List<Types.Shoe>,
    shoeType : Types.ShoeType,
  ) : [Types.Shoe] {
    shoes.filter(func(s) { s.shoeType == shoeType }).toArray();
  };

  public func listDealsOfTheDay(shoes : List.List<Types.Shoe>) : [Types.Shoe] {
    shoes.filter(func(s) { s.isDealsOfTheDay }).toArray();
  };

  public func listFeatured(shoes : List.List<Types.Shoe>) : [Types.Shoe] {
    shoes.filter(func(s) { s.isFeatured }).toArray();
  };

  public func filterShoes(
    shoes : List.List<Types.Shoe>,
    filter : Types.ShoeFilter,
  ) : [Types.Shoe] {
    let result = shoes.filter(func(s) {
      let catOk = switch (filter.category) {
        case (?c) { s.category == c };
        case null { true };
      };
      let typeOk = switch (filter.shoeType) {
        case (?t) { s.shoeType == t };
        case null { true };
      };
      let availOk = switch (filter.availability) {
        case (?a) { s.availability == a };
        case null { true };
      };
      let minOk = switch (filter.minPrice) {
        case (?m) { s.salePrice >= m };
        case null { true };
      };
      let maxOk = switch (filter.maxPrice) {
        case (?m) { s.salePrice <= m };
        case null { true };
      };
      let sizeOk = switch (filter.size) {
        case (?sz) {
          s.sizes.any(func(e) { e.size == sz and e.available });
        };
        case null { true };
      };
      catOk and typeOk and availOk and minOk and maxOk and sizeOk;
    });

    let arr = result.toArray();
    switch (filter.sortOrder) {
      case (? #PriceAsc) {
        arr.sort<Types.Shoe>(func(a, b) {
          if (a.salePrice < b.salePrice) #less
          else if (a.salePrice > b.salePrice) #greater
          else #equal;
        });
      };
      case (? #PriceDesc) {
        arr.sort<Types.Shoe>(func(a, b) {
          if (a.salePrice > b.salePrice) #less
          else if (a.salePrice < b.salePrice) #greater
          else #equal;
        });
      };
      case (? #Newest) {
        arr.sort<Types.Shoe>(func(a, b) {
          if (a.createdAt > b.createdAt) #less
          else if (a.createdAt < b.createdAt) #greater
          else #equal;
        });
      };
      case (? #DiscountDesc) {
        arr.sort<Types.Shoe>(func(a, b) {
          if (a.discountPercent > b.discountPercent) #less
          else if (a.discountPercent < b.discountPercent) #greater
          else #equal;
        });
      };
      case null { arr };
    };
  };
};
