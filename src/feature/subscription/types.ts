export interface SubscriptionPlan {
    readonly planName: string;
    readonly price: number;
    readonly durationDay: number;
    readonly description: string;
    readonly benefits: readonly Benefit[];
    readonly payments: readonly Payment[];
}

export interface PlanCreateOptions {
    readonly planName: string;
    readonly price: number;
    readonly durationDay: number;
    readonly description: string;
    readonly benefits: readonly string[];
}

export interface Benefit {
    readonly code: BenefitCode;
    readonly description: string;
}

export enum BenefitCode {
    NoAds = "NO_ADS",
    ExtendStorage = "EXTEND_STORAGE"
}

export interface Payment {
    readonly transactionId: string;
    readonly amount: number;
    readonly providerTransId: number;
    readonly paymentMethod: PaymentMethod;
    readonly paymentStatus: PaymentStatus;
}

export enum PaymentMethod {
    PayPal = "PAYPAL",
    CreditCard = "CREDIT_CARD",
    Momo = "MOMO",
    ZaloPay = "ZALO_PAY"
}

export enum PaymentStatus {
    Pending = "PENDING",
    Completed = "COMPLETED",
    Failed = "FAILED",
    Refunded = "REFUNDED"
}

export interface SubscriptionStatResult {
    readonly name: string;
    readonly value: number;
}