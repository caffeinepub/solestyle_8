import CartTypes "../types/cart";
import Common "../types/common";
import CartLib "../lib/cart";
import List "mo:core/List";

mixin (
  cartItems : List.List<CartTypes.CartItem>,
  cartItemIdBox : List.List<Nat>,
) {
  public shared query ({ caller }) func getMyCart() : async [CartTypes.CartItem] {
    CartLib.getCart(cartItems, caller);
  };

  public shared ({ caller }) func addToCart(input : CartTypes.CartItemInput) : async CartTypes.CartItem {
    let currentId = cartItemIdBox.at(0);
    let item = CartLib.addToCart(cartItems, currentId, caller, input);
    cartItemIdBox.put(0, currentId + 1);
    item;
  };

  public shared ({ caller }) func updateCartItemQuantity(itemId : CartTypes.CartItemId, quantity : Nat) : async ?CartTypes.CartItem {
    CartLib.updateCartItem(cartItems, caller, itemId, quantity);
  };

  public shared ({ caller }) func removeFromCart(itemId : CartTypes.CartItemId) : async Bool {
    CartLib.removeFromCart(cartItems, caller, itemId);
  };

  public shared ({ caller }) func clearMyCart() : async () {
    CartLib.clearCart(cartItems, caller);
  };
};
