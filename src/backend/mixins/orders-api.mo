import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import ShoeTypes "../types/shoes";
import Common "../types/common";
import AdminLib "../lib/admin";
import OrdersLib "../lib/orders";
import List "mo:core/List";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";

mixin (
  orders : List.List<OrderTypes.Order>,
  cartItems : List.List<CartTypes.CartItem>,
  shoes : List.List<ShoeTypes.Shoe>,
  admins : Set.Set<Common.UserId>,
  orderIdBox : List.List<Nat>,
) {
  public shared ({ caller }) func createOrder(shippingAddress : OrderTypes.ShippingAddress) : async OrderTypes.Order {
    let currentId = orderIdBox.at(0);
    let order = OrdersLib.createOrder(orders, cartItems, shoes, currentId, caller, shippingAddress);
    orderIdBox.put(0, currentId + 1);
    order;
  };

  public shared query ({ caller }) func getMyOrder(orderId : Common.OrderId) : async ?OrderTypes.Order {
    OrdersLib.getOrder(orders, caller, orderId);
  };

  public shared query ({ caller }) func listMyOrders() : async [OrderTypes.Order] {
    OrdersLib.listUserOrders(orders, caller);
  };

  public shared ({ caller }) func adminListAllOrders() : async [OrderTypes.Order] {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    OrdersLib.listAllOrders(orders);
  };

  public shared ({ caller }) func adminUpdateOrderStatus(orderId : Common.OrderId, status : OrderTypes.OrderStatus) : async ?OrderTypes.Order {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    OrdersLib.updateOrderStatus(orders, orderId, status);
  };
};
