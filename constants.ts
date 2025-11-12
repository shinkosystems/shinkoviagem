import { Account, LoyaltyProgram, Issuance, IssuanceStatus, CashFlowTransaction, CashFlowType, BillingTransaction, CreditCard, ClubSubscription, FamilyAccount } from './types';

export const DUMMY_PROGRAMS: LoyaltyProgram[] = [
  { id: 'p1', name: 'Smiles', color: 'bg-orange-500' },
  { id: 'p2', name: 'LATAM Pass', color: 'bg-red-600' },
  { id: 'p3', name: 'TudoAzul', color: 'bg-blue-500' },
  { id: 'p4', name: 'Livelo', color: 'bg-rose-500' },
  { id: 'p5', name: 'TAP Miles&Go', color: 'bg-green-600' },
];

export const DUMMY_ACCOUNTS: Account[] = [
  { id: 'acc1', name: 'LUVER', ownerName: 'Luver Garcia', cpf: '111.222.333-44' },
  { id: 'acc2', name: 'MAELI', ownerName: 'Maeli Silva', cpf: '222.333.444-55' },
  { id: 'acc3', name: 'NEIDE', ownerName: 'Neide Costa', cpf: '333.444.555-66' },
  { id: 'acc4', name: 'VANDERSO', ownerName: 'Vanderso Pereira', cpf: '444.555.666-77'},
  { id: 'acc5', name: 'VERLUCE', ownerName: 'Verluce Almeida', cpf: '555.666.777-88'},
  { id: 'acc6', name: 'AYSLAN', ownerName: 'Ayslan Santos', cpf: '666.777.888-99' },
  { id: 'acc7', name: 'EZEQUIAS', ownerName: 'Ezequias Lima', cpf: '777.888.999-00' },
  { id: 'acc8', name: 'INEDIS', ownerName: 'Inedis Oliveira', cpf: '888.999.000-11' },
  { id: 'acc9', name: 'YASMIN', ownerName: 'Yasmin Teixeira', cpf: '999.000.111-22' },
  { id: 'acc10', name: 'MURILO', ownerName: 'Murilo Teixeira', cpf: '000.111.222-33' },
  { id: 'acc11', name: 'ALEXANDRO', ownerName: 'Alexandro Inedis', cpf: '111.333.555-77' },
  { id: 'acc12', name: 'IZABELLA', ownerName: 'Izabella Verluce', cpf: '222.444.666-88' },
];

export const DUMMY_ISSUANCES: Issuance[] = [
  {
    id: 'is1',
    issuanceDate: '2022-10-20',
    accountId: 'acc1',
    issuer: 'B.M.',
    programId: 'p2',
    miles: 795975,
    cpfsUsed: 2,
    expirationDate: '2023-10-20',
    status: IssuanceStatus.OK,
    observations: 'Observação 1',
  },
  {
    id: 'is2',
    issuanceDate: '2022-09-17',
    accountId: 'acc2',
    issuer: 'MAELI',
    programId: 'p2',
    miles: 87632,
    cpfsUsed: 1,
    expirationDate: '2023-09-17',
    status: IssuanceStatus.OK,
    observations: '',
  },
  {
    id: 'is3',
    issuanceDate: '2022-09-16',
    accountId: 'acc2',
    issuer: 'MAELI',
    programId: 'p2',
    miles: 84514,
    cpfsUsed: 1,
    expirationDate: '2023-09-16',
    status: IssuanceStatus.OK,
    observations: 'Cliente fiel',
  },
   {
    id: 'is4',
    issuanceDate: '2022-09-02',
    accountId: 'acc3',
    issuer: 'B.M.',
    programId: 'p2',
    miles: 155411,
    cpfsUsed: 1,
    expirationDate: '2023-09-02',
    status: IssuanceStatus.OK,
    observations: '',
  },
  {
    id: 'is5',
    issuanceDate: '2022-08-26',
    accountId: 'acc4',
    issuer: 'VANDERSO',
    programId: 'p2',
    miles: 420000,
    cpfsUsed: 1,
    expirationDate: '2023-08-26',
    status: IssuanceStatus.OK,
    observations: 'Primeira emissão',
  },
];

export const DUMMY_CASH_FLOW: CashFlowTransaction[] = [
  { id: 'cf1', date: '2024-07-01', description: 'Venda de Milhas - MAELI', type: CashFlowType.ENTRADA, amount: 1500.00 },
  { id: 'cf2', date: '2024-07-03', description: 'Pagamento Clube Livelo', type: CashFlowType.SAIDA, amount: 42.90 },
  { id: 'cf3', date: '2024-07-05', description: 'Venda de Milhas - LUVER', type: CashFlowType.ENTRADA, amount: 3250.50 },
  { id: 'cf4', date: '2024-07-10', description: 'Compra de Milhas Smiles', type: CashFlowType.SAIDA, amount: 700.00 },
  { id: 'cf5', date: '2024-06-15', description: 'Venda de Milhas - NEIDE', type: CashFlowType.ENTRADA, amount: 850.00 },
  { id: 'cf6', date: '2024-06-20', description: 'Pagamento Fatura Cartão', type: CashFlowType.SAIDA, amount: 2100.00 },
  { id: 'cf7', date: '2024-05-25', description: 'Adiantamento Cliente', type: CashFlowType.ENTRADA, amount: 500.00 },
];

export const DUMMY_BILLING: BillingTransaction[] = [
    { id: 'b1', date: '2024-07-01', description: 'Emissão 68k Smiles - Cliente A', cost: 952.00, saleValue: 1500.00 },
    { id: 'b2', date: '2024-07-05', description: 'Emissão 150k LATAM - Cliente B', cost: 2100.00, saleValue: 3250.50 },
    { id: 'b3', date: '2024-06-15', description: 'Emissão 40k Azul - Cliente C', cost: 560.00, saleValue: 850.00 },
];

export const DUMMY_CARDS: CreditCard[] = [
    { id: 'c1', name: 'Pão de Açúcar', bank: 'Itaú', limit: 20000, status: 'Ativo' },
    { id: 'c2', name: 'Azul Infinite', bank: 'Itaú', limit: 50000, status: 'Ativo' },
    { id: 'c3', name: 'Bradesco Elo Nanquim', bank: 'Bradesco', limit: 35000, status: 'Ativo' },
];

export const DUMMY_CLUBS: ClubSubscription[] = [
    { id: 'cl1', accountId: 'acc4', programId: 'p1', clubTier: '1k', monthlyCost: 10.00, chargeDay: 5, paymentMethod: 'Santander', cardLastDigits: '5936', status: 'Ativo', startDate: '2021-08-03', nextActionDate: '2022-09-06', notes: 'Cancelar ou conseguir desconto' },
    { id: 'cl2', accountId: 'acc1', programId: 'p4', clubTier: '1k => 12k', monthlyCost: 489.90, chargeDay: 6, paymentMethod: 'Santander', cardLastDigits: '5936', status: 'Ativo', startDate: '2021-05-06', nextActionDate: '2022-07-12', notes: 'DOWNGRADE: Bonus (75%) 3º e (75%) 6º mês' },
    { id: 'cl3', accountId: 'acc6', programId: 'p4', clubTier: '12k', monthlyCost: 489.90, chargeDay: 10, paymentMethod: 'PDA', cardLastDigits: '3078', status: 'Ativo', startDate: '2022-09-10', nextActionDate: '2023-11-11', notes: 'Ass. + Bonus 9,6k 3º, 6º, 9º, 12º e 15º mês' },
    { id: 'cl4', accountId: 'acc8', programId: 'p5', clubTier: '1k', monthlyCost: 49.00, chargeDay: 20, paymentMethod: 'C6Bank', cardLastDigits: '0989', status: 'Ativo', startDate: '2021-12-26', nextActionDate: '2022-11-26', notes: 'Ver se vai refazer o clube ou é automatico' },
    { id: 'cl5', accountId: 'acc3', programId: 'p1', clubTier: '1k', monthlyCost: 42.00, chargeDay: 15, paymentMethod: 'Méliuz', cardLastDigits: '2018', status: 'Cancelado', startDate: '2020-12-15', nextActionDate: '2023-11-14', notes: 'DOWNGRADE: Bonus (75%) 3º e (75%) 6º mês' },
];

export const DUMMY_FAMILY_ACCOUNTS: FamilyAccount[] = [
    { id: 'fam1', name: 'TEIXEIRA', formationDate: '2021-06-05', adminAccountId: 'acc1', memberAccountIds: ['acc9', 'acc10'] },
    { id: 'fam2', name: 'MAELI', formationDate: '2021-06-05', adminAccountId: 'acc2', memberAccountIds: ['acc7', 'acc5'] },
    { id: 'fam3', name: 'INEDIS', formationDate: '2021-06-29', adminAccountId: 'acc8', memberAccountIds: ['acc11', 'acc2', 'acc6'] },
    { id: 'fam4', name: 'VERLUCE', formationDate: '2021-07-20', adminAccountId: 'acc5', memberAccountIds: ['acc8', 'acc1'] },
];
