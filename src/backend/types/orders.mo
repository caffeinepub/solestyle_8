import Common "common";

module {
  public type OrderId = Common.OrderId;

  public type OrderStatus = {
    #Pending;
    #Confirmed;
    #Shipped;
    #Delivered;
    #Cancelled;
  };

  public type ShippingAddress = {
    fullName : Text;
    addressLine1 : Text;
    addressLine2 : Text;
    city : Text;
    state : Text;
    postalCode : Text;
    country : Text;
    phone : Text;
  };

  public type OrderLineItem = {
    shoeId : Common.ShoeId;
    shoeName : Text;
    size : Text;
    quantity : Nat;
    unitPrice : Nat;
  };

  public type Order = {
    id : OrderId;
    userId : Common.UserId;
    items : [OrderLineItem];
    shippingAddress : ShippingAddress;
    status : OrderStatus;
    totalPrice : Nat;
    createdAt : Common.Timestamp;
  };
};
