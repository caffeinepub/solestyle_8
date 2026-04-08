import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import ShoeTypes "../types/shoes";
import Common "../types/common";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public func createOrder(
    orders : List.List<OrderTypes.Order>,
    cartItems : List.List<CartTypes.CartItem>,
    shoes : List.List<ShoeTypes.Shoe>,
    nextId : Nat,
    userId : Common.UserId,
    shippingAddress : OrderTypes.ShippingAddress,
  ) : OrderTypes.Order {
    let userCart = cartItems.filter(func(c) { Principal.equal(c.userId, userId) }).toArray();
    if (userCart.size() == 0) Runtime.trap("Cart is empty");

    let lineItems = userCart.map(func(c) {
      let shoe = switch (shoes.find(func(s) { s.id == c.shoeId })) {
        case (?s) { s };
        case null { Runtime.trap("Shoe not found: " # debug_show(c.shoeId)) };
      };
      {
        shoeId = c.shoeId;
        shoeName = shoe.name;
        size = c.size;
        quantity = c.quantity;
        unitPrice = shoe.salePrice;
      };
    });

    let total = lineItems.foldLeft(0, func(acc, item) {
      acc + item.unitPrice * item.quantity;
    });

    let order : OrderTypes.Order = {
      id = nextId;
      userId = userId;
      items = lineItems;
      shippingAddress = shippingAddress;
      status = #Pending;
      totalPrice = total;
      createdAt = Time.now();
    };
    orders.add(order);

    // Clear the user's cart
    let remaining = cartItems.filter(func(c) { not Principal.equal(c.userId, userId) });
    cartItems.clear();
    cartItems.append(remaining);

    order;
  };

  public func getOrder(
    orders : List.List<OrderTypes.Order>,
    userId : Common.UserId,
    orderId : Common.OrderId,
  ) : ?OrderTypes.Order {
    orders.find(func(o) { o.id == orderId and Principal.equal(o.userId, userId) });
  };

  public func listUserOrders(
    orders : List.List<OrderTypes.Order>,
    userId : Common.UserId,
  ) : [OrderTypes.Order] {
    orders.filter(func(o) { Principal.equal(o.userId, userId) }).toArray();
  };

  public func listAllOrders(orders : List.List<OrderTypes.Order>) : [OrderTypes.Order] {
    orders.toArray();
  };

  public func updateOrderStatus(
    orders : List.List<OrderTypes.Order>,
    orderId : Common.OrderId,
    status : OrderTypes.OrderStatus,
  ) : ?OrderTypes.Order {
    var updated : ?OrderTypes.Order = null;
    orders.mapInPlace(func(o) {
      if (o.id == orderId) {
        let u : OrderTypes.Order = { o with status };
        updated := ?u;
        u;
      } else { o };
    });
    updated;
  };
};
