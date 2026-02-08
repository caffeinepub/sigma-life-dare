import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TruthOrDare {
    id: bigint;
    contentText: string;
    contentType: ContentType;
    difficulty: Difficulty;
    category: Category;
}
export interface ContentDay {
    date: string;
    activities: Array<[string, boolean]>;
}
export interface ContentWeek {
    weekStartDate: string;
    days: Array<ContentDay>;
}
export interface Report {
    contentId: bigint;
    timestamp: bigint;
    reason: string;
}
export interface UserProfile {
    name: string;
}
export enum Category {
    fun = "fun",
    social = "social",
    productivity = "productivity",
    confidence = "confidence",
    kindness = "kindness",
    selfReflection = "selfReflection"
}
export enum ContentType {
    truth = "truth",
    dare = "dare"
}
export enum Difficulty {
    easy = "easy",
    hard = "hard",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addContent(category: Category, difficulty: Difficulty, contentType: ContentType, contentText: string): Promise<void>;
    addDailyChallenge(date: string, challenge: TruthOrDare): Promise<void>;
    addInitialContent(): Promise<void>;
    addInitialDailyChallenges(): Promise<void>;
    addRevenue(amount: number): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    earnBadge(userId: string, badgeName: string): Promise<void>;
    getAllContent(): Promise<Array<TruthOrDare>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContentByCategory(category: Category): Promise<Array<TruthOrDare>>;
    getContentByDifficulty(difficulty: Difficulty): Promise<Array<TruthOrDare>>;
    getContentByFilters(category: Category, difficulty: Difficulty, contentType: ContentType): Promise<Array<TruthOrDare>>;
    getContentByType(contentType: ContentType): Promise<Array<TruthOrDare>>;
    getDailyChallenge(date: string): Promise<TruthOrDare | null>;
    getMonthlyHabitTracking(month: string): Promise<Array<[string, boolean]>>;
    getReports(): Promise<Array<Report>>;
    getRevenuePerUser(): Promise<number>;
    getSkillProgress(userId: string, skill: string): Promise<bigint | null>;
    getTotalRevenue(): Promise<number>;
    getTotalUsers(): Promise<bigint>;
    getUserBadges(userId: string): Promise<Array<string>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWeeklyHabitTracking(startDate: string): Promise<ContentWeek>;
    incrementUserCount(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    reportContent(contentId: bigint, reason: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateSkillProgress(userId: string, skill: string, progress: bigint): Promise<void>;
    validateContent(contentText: string): Promise<boolean>;
}
