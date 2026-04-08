import Types "../types/deals";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func listDeals(deals : List.List<Types.Deal>) : [Types.Deal] {
    deals.toArray();
  };

  public func listActiveDeals(deals : List.List<Types.Deal>) : [Types.Deal] {
    let now = Time.now();
    deals.filter(func(d) {
      d.isActive and d.startTime <= now and d.endTime >= now;
    }).toArray();
  };

  public func getDeal(deals : List.List<Types.Deal>, id : Common.DealId) : ?Types.Deal {
    deals.find(func(d) { d.id == id });
  };

  public func addDeal(
    deals : List.List<Types.Deal>,
    nextId : Nat,
    input : Types.DealInput,
  ) : Types.Deal {
    let deal : Types.Deal = {
      id = nextId;
      shoeId = input.shoeId;
      discountPercent = input.discountPercent;
      startTime = input.startTime;
      endTime = input.endTime;
      isActive = true;
    };
    deals.add(deal);
    deal;
  };

  public func updateDeal(
    deals : List.List<Types.Deal>,
    id : Common.DealId,
    input : Types.DealInput,
  ) : ?Types.Deal {
    var updated : ?Types.Deal = null;
    deals.mapInPlace(func(d) {
      if (d.id == id) {
        let u : Types.Deal = {
          id = d.id;
          shoeId = input.shoeId;
          discountPercent = input.discountPercent;
          startTime = input.startTime;
          endTime = input.endTime;
          isActive = d.isActive;
        };
        updated := ?u;
        u;
      } else { d };
    });
    updated;
  };

  public func deleteDeal(deals : List.List<Types.Deal>, id : Common.DealId) : Bool {
    let sizeBefore = deals.size();
    let filtered = deals.filter(func(d) { d.id != id });
    deals.clear();
    deals.append(filtered);
    deals.size() < sizeBefore;
  };

  public func setDealActive(
    deals : List.List<Types.Deal>,
    id : Common.DealId,
    isActive : Bool,
  ) : Bool {
    var found = false;
    deals.mapInPlace(func(d) {
      if (d.id == id) {
        found := true;
        { d with isActive };
      } else { d };
    });
    found;
  };
};
