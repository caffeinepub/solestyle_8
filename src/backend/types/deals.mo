import Common "common";

module {
  public type DealId = Common.DealId;
  public type ShoeId = Common.ShoeId;

  public type Deal = {
    id : DealId;
    shoeId : ShoeId;
    discountPercent : Nat;
    startTime : Common.Timestamp;
    endTime : Common.Timestamp;
    isActive : Bool;
  };

  public type DealInput = {
    shoeId : ShoeId;
    discountPercent : Nat;
    startTime : Common.Timestamp;
    endTime : Common.Timestamp;
  };
};
