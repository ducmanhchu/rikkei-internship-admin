export interface User {
    readonly firstName: string;
    readonly lastName: string;
    readonly email?: string;
    readonly profileImage: string | null;
    readonly bio: string | null;
    readonly status: UserStatus;
}

export interface UserQueryResult {
    readonly firstName: string;
    readonly lastName: string;
    readonly profileImage: string | null;
    readonly bio: string;
    readonly status: UserStatus;
}

export type UserStatus = "ACTIVE" | "VERIFY" | "BLOCKED";

export type UserStatusStatsResult = {
    readonly [x in UserStatus]: number;
}