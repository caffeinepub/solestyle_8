import Types "../types/cart";
import Common "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public func getCart(
    cartItems : List.List<Types.CartItem>,
    userId : Common.UserId,
  ) : [Types.CartItem] {
    cartItems.filter(func(item) { Principal.equal(item.userId, userId) }).toArray();
  };

  public func addToCart(
    cartItems : List.List<Types.CartItem>,
    nextId : Nat,
    userId : Common.UserId,
    input : Types.CartItemInput,
  ) : Types.CartItem {
    let item : Types.CartItem = {
      id = nextId;
      userId = userId;
      shoeId = input.shoeId;
      size = input.size;
      quantity = input.quantity;
    };
    cartItems.add(item);
    item;
  };

  public func updateCartItem(
    cartItems : List.List<Types.CartItem>,
    userId : Common.UserId,
    itemId : Types.CartItemId,
    quantity : Nat,
  ) : ?Types.CartItem {
    var updated : ?Types.CartItem = null;
    cartItems.mapInPlace(func(item) {
      if (item.id == itemId and Principal.equal(item.userId, userId)) {
        let u : Types.CartItem = { item with quantity };
        updated := ?u;
        u;
      } else { item };
    });
    updated;
  };

  public func removeFromCart(
    cartItems : List.List<Types.CartItem>,
    userId : Common.UserId,
    itemId : Types.CartItemId,
  ) : Bool {
    let sizeBefore = cartItems.size();
    let filtered = cartItems.filter(func(item) {
      not (item.id == itemId and Principal.equal(item.userId, userId));
    });
    cartItems.clear();
    cartItems.append(filtered);
    cartItems.size() < sizeBefore;
  };

  public func clearCart(
    cartItems : List.List<Types.CartItem>,
    userId : Common.UserId,
  ) {
    let filtered = cartItems.filter(func(item) { not Principal.equal(item.userId, userId) });
    cartItems.clear();
    cartItems.append(filtered);
  };
};
