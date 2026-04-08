import ShoeTypes "../types/shoes";
import Common "../types/common";
import AdminLib "../lib/admin";
import ShoesLib "../lib/shoes";
import List "mo:core/List";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";

mixin (
  shoes : List.List<ShoeTypes.Shoe>,
  admins : Set.Set<Common.UserId>,
  shoeIdBox : List.List<Nat>,
) {
  // --- Public queries ---

  public query func listShoes() : async [ShoeTypes.Shoe] {
    ShoesLib.listShoes(shoes);
  };

  public query func getShoe(id : Common.ShoeId) : async ?ShoeTypes.Shoe {
    ShoesLib.getShoe(shoes, id);
  };

  public query func listShoesByCategory(category : ShoeTypes.Category) : async [ShoeTypes.Shoe] {
    ShoesLib.listByCategory(shoes, category);
  };

  public query func listShoesByType(shoeType : ShoeTypes.ShoeType) : async [ShoeTypes.Shoe] {
    ShoesLib.listByType(shoes, shoeType);
  };

  public query func listDealsOfTheDay() : async [ShoeTypes.Shoe] {
    ShoesLib.listDealsOfTheDay(shoes);
  };

  public query func listFeaturedShoes() : async [ShoeTypes.Shoe] {
    ShoesLib.listFeatured(shoes);
  };

  public query func filterShoes(filter : ShoeTypes.ShoeFilter) : async [ShoeTypes.Shoe] {
    ShoesLib.filterShoes(shoes, filter);
  };

  // --- Admin mutations ---

  public shared ({ caller }) func adminCreateShoe(input : ShoeTypes.ShoeInput) : async ShoeTypes.Shoe {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    let currentId = shoeIdBox.at(0);
    let shoe = ShoesLib.addShoe(shoes, currentId, input);
    shoeIdBox.put(0, currentId + 1);
    shoe;
  };

  public shared ({ caller }) func adminUpdateShoe(id : Common.ShoeId, input : ShoeTypes.ShoeInput) : async ?ShoeTypes.Shoe {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    ShoesLib.updateShoe(shoes, id, input);
  };

  public shared ({ caller }) func adminDeleteShoe(id : Common.ShoeId) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    ShoesLib.deleteShoe(shoes, id);
  };
};
