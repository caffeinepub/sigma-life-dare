import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Char "mo:core/Char";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  type Category = {
    #confidence;
    #social;
    #selfReflection;
    #productivity;
    #kindness;
    #fun;
  };

  type Difficulty = { #easy; #medium; #hard };

  type ContentType = { #truth; #dare };

  type TruthOrDare = {
    id : Nat;
    category : Category;
    difficulty : Difficulty;
    contentType : ContentType;
    contentText : Text;
  };

  type DailyChallenge = {
    date : Text;
    challenge : TruthOrDare;
  };

  let content = List.empty<TruthOrDare>();

  let dailyChallenges = Map.empty<Text, TruthOrDare>();

  // Admin panel data
  var totalUsers = 0 : Nat;
  var totalRevenue = 0.0;
  let revenueYear = 2024;

  // New state for role-based authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type required by frontend
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func addContent(category : Category, difficulty : Difficulty, contentType : ContentType, contentText : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add content");
    };
    let id = content.size() + 1;
    let newContent : TruthOrDare = {
      id;
      category;
      difficulty;
      contentType;
      contentText;
    };
    content.add(newContent);
  };

  public shared ({ caller }) func addDailyChallenge(date : Text, challenge : TruthOrDare) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add daily challenges");
    };
    dailyChallenges.add(date, challenge);
  };

  public query ({ caller }) func getContentByCategory(category : Category) : async [TruthOrDare] {
    let filteredContent = content.values().filter(
      func(c) {
        c.category == category;
      }
    );
    filteredContent.toArray();
  };

  public query ({ caller }) func getContentByDifficulty(difficulty : Difficulty) : async [TruthOrDare] {
    let filteredContent = content.values().filter(
      func(c) {
        c.difficulty == difficulty;
      }
    );
    filteredContent.toArray();
  };

  public query ({ caller }) func getContentByType(contentType : ContentType) : async [TruthOrDare] {
    let filteredContent = content.values().filter(
      func(c) {
        c.contentType == contentType;
      }
    );
    filteredContent.toArray();
  };

  public query ({ caller }) func getDailyChallenge(date : Text) : async ?TruthOrDare {
    dailyChallenges.get(date);
  };

  public query ({ caller }) func getAllContent() : async [TruthOrDare] {
    content.toArray();
  };

  public query ({ caller }) func getContentByFilters(category : Category, difficulty : Difficulty, contentType : ContentType) : async [TruthOrDare] {
    let filteredContent = content.values().filter(
      func(c) {
        c.category == category and c.difficulty == difficulty and c.contentType == contentType
      }
    );
    filteredContent.toArray();
  };

  type Report = {
    contentId : Nat;
    reason : Text;
    timestamp : Int;
  };

  let reports = List.empty<Report>();

  public shared ({ caller }) func reportContent(contentId : Nat, reason : Text) : async () {
    let timestamp = Time.now();
    let newReport : Report = {
      contentId;
      reason;
      timestamp;
    };
    reports.add(newReport);
  };

  public query ({ caller }) func getReports() : async [Report] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view reports");
    };
    reports.toArray();
  };

  public shared ({ caller }) func validateContent(contentText : Text) : async Bool {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can validate content");
    };
    let forbiddenWords = ["violence", "sexual", "abusive", "dangerous", "illegal"];

    for (word in forbiddenWords.values()) {
      let lowerContent = contentText.map(
        func(c) {
          if (c >= 'A' and c <= 'Z') {
            Char.fromNat32(c.toNat32() + 32);
          } else {
            c;
          };
        }
      );
      if (lowerContent.contains(#text word)) {
        return false;
      };
    };
    true;
  };

  public shared ({ caller }) func addInitialContent() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can initialize content");
    };
    let initialContent : [(Category, Difficulty, ContentType, Text)] = [
      (#confidence, #easy, #dare, "Compliment yourself"),
      (#social, #medium, #truth, "Share your favorite memory"),
      (#kindness, #easy, #dare, "Help someone today"),
      (#productivity, #hard, #truth, "List three goals"),
      (#fun, #medium, #dare, "Sing a happy song"),
      (#selfReflection, #easy, #truth, "Describe your strengths"),
    ];

    for ((category, difficulty, contentType, contentText) in initialContent.values()) {
      await addContent(category, difficulty, contentType, contentText);
    };
  };

  public shared ({ caller }) func addInitialDailyChallenges() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can initialize daily challenges");
    };
    let dayToText = [
      ("Monday", "Start your week with positivity!"),
      ("Tuesday", "Share a fun fact about yourself."),
      ("Wednesday", "Compliment a stranger."),
      ("Thursday", "Try a new healthy activity."),
      ("Friday", "Reflect on your week."),
      ("Saturday", "Do something creative."),
      ("Sunday", "Plan for the upcoming week."),
    ];

    let challenges = [
      {
        id = 1;
        category = #kindness;
        difficulty = #easy;
        contentType = #dare;
        contentText = "Help someone today";
      },
      {
        id = 2;
        category = #social;
        difficulty = #easy;
        contentType = #truth;
        contentText = "Share a childhood memory";
      },
      {
        id = 3;
        category = #fun;
        difficulty = #medium;
        contentType = #dare;
        contentText = "Dance in public for 30 seconds";
      },
      {
        id = 4;
        category = #productivity;
        difficulty = #easy;
        contentType = #truth;
        contentText = "List three goals for this week";
      },
      {
        id = 5;
        category = #selfReflection;
        difficulty = #medium;
        contentType = #dare;
        contentText = "Try a new healthy recipe";
      },
      {
        id = 6;
        category = #confidence;
        difficulty = #hard;
        contentType = #truth;
        contentText = "Share a personal challenge you've overcome";
      },
      {
        id = 7;
        category = #kindness;
        difficulty = #medium;
        contentType = #dare;
        contentText = "Compliment three people today";
      },
    ];

    for (i in dayToText.keys()) {
      let (day, _) = dayToText[i];
      dailyChallenges.add(day, challenges[i]);
    };
  };

  type ContentDay = {
    date : Text;
    activities : [(Text, Bool)];
  };

  type ContentWeek = {
    weekStartDate : Text;
    days : [ContentDay];
  };

  public query ({ caller }) func getWeeklyHabitTracking(startDate : Text) : async ContentWeek {
    let week = {
      weekStartDate = startDate;
      days = [
        { date = "Monday"; activities = [("daily_challenge", true)] },
        { date = "Tuesday"; activities = [("truth", false)] },
        { date = "Wednesday"; activities = [("dare", true)] },
        { date = "Thursday"; activities = [("daily_challenge", false)] },
        { date = "Friday"; activities = [("truth", true)] },
        { date = "Saturday"; activities = [("dare", true)] },
        { date = "Sunday"; activities = [("daily_challenge", true)] },
      ];
    };
    week;
  };

  public query ({ caller }) func getMonthlyHabitTracking(month : Text) : async [(Text, Bool)] {
    [
      ("January", true),
      ("February", false),
      ("March", true),
      ("April", true),
      ("May", false),
      ("June", true),
      ("July", false),
      ("August", true),
      ("September", false),
      ("October", true),
      ("November", false),
      ("December", true),
    ];
  };

  let rewardBadges = Map.empty<Text, Text>();

  public shared ({ caller }) func earnBadge(userId : Text, badgeName : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can award badges");
    };
    if (rewardBadges.containsKey(userId)) { Runtime.trap("Badge already earned by user") };
    rewardBadges.add(userId, badgeName);
  };

  public query ({ caller }) func getUserBadges(userId : Text) : async [Text] {
    let badges = Array.fromIter(
      rewardBadges.entries().filter(
        func((id, _)) {
          id == userId;
        }
      ),
    );
    badges.map(func((_, badge)) { badge });
  };

  let skillProgress = Map.empty<Text, Nat>();

  public shared ({ caller }) func updateSkillProgress(userId : Text, skill : Text, progress : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update skill progress");
    };
    // Users can only update their own progress
    let callerText = caller.toText();
    if (userId != callerText and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only update your own skill progress");
    };
    let key = userId # "_" # skill;
    if (skillProgress.containsKey(key)) {
      switch (skillProgress.get(key)) {
        case (?existing) {
          if (progress < existing) {
            Runtime.trap("Progress cannot decrease");
          };
        };
        case (null) {};
      };
    };
    skillProgress.add(key, progress);
  };

  public query ({ caller }) func getSkillProgress(userId : Text, skill : Text) : async ?Nat {
    skillProgress.get(userId # "_" # skill);
  };

  // Admin panel endpoints
  public shared ({ caller }) func incrementUserCount() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can increment user count");
    };
    totalUsers += 1;
  };

  public shared ({ caller }) func addRevenue(amount : Float) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add revenue");
    };
    totalRevenue += amount;
  };

  public query ({ caller }) func getTotalUsers() : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view user statistics");
    };
    totalUsers;
  };

  public query ({ caller }) func getTotalRevenue() : async Float {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view revenue statistics");
    };
    totalRevenue;
  };

  public query ({ caller }) func getRevenuePerUser() : async Float {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view revenue statistics");
    };
    if (totalUsers == 0) {
      return 0.0;
    };
    totalRevenue / totalUsers.toFloat();
  };
};
