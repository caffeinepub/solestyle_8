import Common "../types/common";
import AdminLib "../lib/admin";
import Set "mo:core/Set";
import Principal "mo:core/Principal";

mixin (admins : Set.Set<Common.UserId>) {
  public shared ({ caller }) func addAdmin(newAdmin : Common.UserId) : async () {
    AdminLib.addAdmin(admins, caller, newAdmin);
  };

  public shared ({ caller }) func removeAdmin(target : Common.UserId) : async () {
    AdminLib.removeAdmin(admins, caller, target);
  };

  public query func listAdmins() : async [Common.UserId] {
    AdminLib.listAdmins(admins);
  };

  public shared query ({ caller }) func isAdmin() : async Bool {
    AdminLib.isAdmin(admins, caller);
  };
};
