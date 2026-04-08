import Common "../types/common";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func isAdmin(admins : Set.Set<Common.UserId>, caller : Common.UserId) : Bool {
    admins.contains(caller);
  };

  public func addAdmin(admins : Set.Set<Common.UserId>, caller : Common.UserId, newAdmin : Common.UserId) {
    if (not isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    admins.add(newAdmin);
  };

  public func removeAdmin(admins : Set.Set<Common.UserId>, caller : Common.UserId, target : Common.UserId) {
    if (not isAdmin(admins, caller)) Runtime.trap("Unauthorized: caller is not an admin");
    admins.remove(target);
  };

  public func listAdmins(admins : Set.Set<Common.UserId>) : [Common.UserId] {
    admins.toArray();
  };
};
