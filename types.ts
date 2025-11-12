export interface LoyaltyProgram {
  id: string;
  name: string;
  color: string;
}

export interface Account {
  id: string;
  name: string; // e.g., LUVER, MAEU from the sheet
  ownerName: string; // The person's full name
  cpf: string;
}

export enum IssuanceStatus {
  OK = 'OK',
  PENDING = 'Pendente',
}

export interface Issuance {
  id:string;
  issuanceDate: string;
  accountId: string;
  issuer: string; // e.g., B.M., Maeu
  programId: string;
  miles: number;
  cpfsUsed: number;
  expirationDate: string;
  status: IssuanceStatus;
  observations: string;
}

export enum CashFlowType {
  ENTRADA = 'Entrada',
  SAIDA = 'Saída',
}

export interface CashFlowTransaction {
  id: string;
  date: string;
  description: string;
  type: CashFlowType;
  amount: number;
}

export interface BillingTransaction {
  id: string;
  date: string;
  description: string;
  cost: number;
  saleValue: number;
}

export interface CreditCard {
  id: string;
  name: string;
  bank: string;
  limit: number;
  status: 'Ativo' | 'Cancelado';
}

export interface ClubSubscription {
  id: string;
  accountId: string;
  programId: string;
  clubTier: string; // e.g., 1k, 1k => 12k
  monthlyCost: number;
  chargeDay: number;
  paymentMethod: string; // e.g., Santander, PDA
  cardLastDigits?: string;
  status: 'Ativo' | 'Cancelado';
  startDate: string;
  nextActionDate?: string; // For downgrade/cancel reminders
  notes?: string;
}

export interface FamilyAccount {
  id: string;
  name: string;
  formationDate: string;
  adminAccountId: string;
  memberAccountIds: string[];
}
