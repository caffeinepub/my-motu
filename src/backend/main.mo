actor {
  var response : ?Bool = null;

  public shared ({ caller }) func submitResponse(isLoved : Bool) : async () {
    response := ?isLoved;
  };

  public query ({ caller }) func getResponse() : async ?Bool {
    response;
  };
};
