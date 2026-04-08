import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type ShoeId = Common.ShoeId;

  public type Category = { #Men; #Women; #Kids; #Unisex };
  public type ShoeType = { #Running; #Casual; #Sport; #Formal; #Football; #Basketball; #Tennis; #Training; #Hiking };
  public type Availability = { #InStock; #LowStock; #OutOfStock };
  public type SortOrder = { #PriceAsc; #PriceDesc; #Newest; #DiscountDesc };

  public type SizeEntry = {
    size : Text;
    available : Bool;
  };

  public type ShoeInput = {
    name : Text;
    brand : Text;
    category : Category;
    shoeType : ShoeType;
    description : Text;
    images : [Storage.ExternalBlob];
    originalPrice : Nat;
    salePrice : Nat;
    discountPercent : Nat;
    sizes : [SizeEntry];
    colors : [Text];
    availability : Availability;
    isFeatured : Bool;
    isDealsOfTheDay : Bool;
  };

  public type Shoe = {
    id : ShoeId;
    name : Text;
    brand : Text;
    category : Category;
    shoeType : ShoeType;
    description : Text;
    images : [Storage.ExternalBlob];
    originalPrice : Nat;
    salePrice : Nat;
    discountPercent : Nat;
    sizes : [SizeEntry];
    colors : [Text];
    availability : Availability;
    isFeatured : Bool;
    isDealsOfTheDay : Bool;
    createdAt : Common.Timestamp;
  };

  public type ShoeFilter = {
    category : ?Category;
    shoeType : ?ShoeType;
    availability : ?Availability;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    size : ?Text;
    sortOrder : ?SortOrder;
  };
};
