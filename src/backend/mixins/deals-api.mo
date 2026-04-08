import DealTypes "../types/deals";
import Common "../types/common";
import AdminLib "../lib/admin";
import DealsLib "../lib/deals";
import List "mo:core/List";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";

mixin (
  deals : List.List<DealTypes.Deal>,
  admins : Set.Set<Common.UserId>,
  dealIdBox : List.List<Nat>,
) {
  public query func listActiveDeals() : async [DealTypes.Deal] {
    DealsLib.listActiveDeals(deals);
  };

  public query func listAllDeals() : async [DealTypes.Deal] {
    DealsLib.listDeals(deals);
  };

  public query func getDeal(id : Common.DealId) : async ?DealTypes.Deal {
    DealsLib.getDeal(deals, id);
  };

  public shared ({ caller }) func adminCreateDeal(input : DealTypes.DealInput) : async DealTypes.Deal {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    let currentId = dealIdBox.at(0);
    let deal = DealsLib.addDeal(deals, currentId, input);
    dealIdBox.put(0, currentId + 1);
    deal;
  };

  public shared ({ caller }) func adminUpdateDeal(id : Common.DealId, input : DealTypes.DealInput) : async ?DealTypes.Deal {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    DealsLib.updateDeal(deals, id, input);
  };

  public shared ({ caller }) func adminDeleteDeal(id : Common.DealId) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    DealsLib.deleteDeal(deals, id);
  };

  public shared ({ caller }) func adminSetDealActive(id : Common.DealId, isActive : Bool) : async Bool {
    if (not AdminLib.isAdmin(admins, caller)) Runtime.trap("Unauthorized");
    DealsLib.setDealActive(deals, id, isActive);
  };
};
