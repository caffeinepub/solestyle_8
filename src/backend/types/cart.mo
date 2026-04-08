import Common "common";

module {
  public type CartItemId = Nat;

  public type CartItem = {
    id : CartItemId;
    userId : Common.UserId;
    shoeId : Common.ShoeId;
    size : Text;
    quantity : Nat;
  };

  public type CartItemInput = {
    shoeId : Common.ShoeId;
    size : Text;
    quantity : Nat;
  };
};
