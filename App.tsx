import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AccountManager } from './components/ClientManager';
import { IssuanceManager } from './components/TransactionManager';
import { CashFlow } from './components/CashFlow';
import { Billing } from './components/Billing';
import { ClubManager } from './components/ClubManager';
import { FamilyAccountManager } from './components/FamilyAccountManager';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Account, LoyaltyProgram, Issuance, CashFlowTransaction, BillingTransaction, CreditCard, ClubSubscription, FamilyAccount } from './types';
import { DUMMY_ACCOUNTS, DUMMY_PROGRAMS, DUMMY_ISSUANCES, DUMMY_CASH_FLOW, DUMMY_BILLING, DUMMY_CARDS, DUMMY_CLUBS, DUMMY_FAMILY_ACCOUNTS } from './constants';

export type View = 'dashboard' | 'accounts' | 'issuance' | 'cashflow' | 'billing' | 'clubs' | 'familyAccounts';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [currentView, setCurrentView] = useState<View>('dashboard');
  
  const [accounts, setAccounts] = useState<Account[]>(DUMMY_ACCOUNTS);
  const [issuances, setIssuances] = useState<Issuance[]>(DUMMY_ISSUANCES);
  const [programs] = useState<LoyaltyProgram[]>(DUMMY_PROGRAMS);
  const [cashFlow, setCashFlow] = useState<CashFlowTransaction[]>(DUMMY_CASH_FLOW);
  const [billing, setBilling] = useState<BillingTransaction[]>(DUMMY_BILLING);
  const [cards, setCards] = useState<CreditCard[]>(DUMMY_CARDS);
  const [clubs, setClubs] = useState<ClubSubscription[]>(DUMMY_CLUBS);
  const [familyAccounts, setFamilyAccounts] = useState<FamilyAccount[]>(DUMMY_FAMILY_ACCOUNTS);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  
  const handleLogin = () => setIsAuthenticated(true);
  const handleRegister = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthMode('login');
  };

  const addAccount = (account: Omit<Account, 'id'>) => {
    const newAccount: Account = { ...account, id: `acc${Date.now()}` };
    setAccounts(prev => [newAccount, ...prev]);
  };

  const updateAccount = (updatedAccount: Account) => {
    setAccounts(prev => prev.map(a => a.id === updatedAccount.id ? updatedAccount : a));
  };

  const deleteAccount = (accountId: string) => {
    setAccounts(prev => prev.filter(a => a.id !== accountId));
    setIssuances(prev => prev.filter(i => i.accountId !== accountId));
  };

  const addIssuance = (issuance: Omit<Issuance, 'id'>) => {
    const newIssuance: Issuance = { ...issuance, id: `is${Date.now()}` };
    setIssuances(prev => [newIssuance, ...prev]);
  };
  
  const deleteIssuance = (issuanceId: string) => {
    setIssuances(prev => prev.filter(i => i.id !== issuanceId));
  };
  
  const addClub = (club: Omit<ClubSubscription, 'id'>) => {
    const newClub: ClubSubscription = { ...club, id: `club${Date.now()}` };
    setClubs(prev => [newClub, ...prev]);
  };

  const updateClub = (updatedClub: ClubSubscription) => {
    setClubs(prev => prev.map(c => c.id === updatedClub.id ? updatedClub : c));
  };

  const deleteClub = (clubId: string) => {
    setClubs(prev => prev.filter(c => c.id !== clubId));
  };
  
  const addFamilyAccount = (familyAccount: Omit<FamilyAccount, 'id'>) => {
    const newFamilyAccount: FamilyAccount = { ...familyAccount, id: `fam${Date.now()}` };
    setFamilyAccounts(prev => [newFamilyAccount, ...prev]);
  };

  const updateFamilyAccount = (updatedFamilyAccount: FamilyAccount) => {
    setFamilyAccounts(prev => prev.map(fa => fa.id === updatedFamilyAccount.id ? updatedFamilyAccount : fa));
  };

  const deleteFamilyAccount = (familyAccountId: string) => {
    setFamilyAccounts(prev => prev.filter(fa => fa.id !== familyAccountId));
  };

  const viewTitles: Record<View, string> = {
    dashboard: 'Dashboard',
    accounts: 'Gerenciar Contas',
    issuance: 'Controle de Emissão',
    cashflow: 'Fluxo de Caixa',
    billing: 'Faturamento',
    clubs: 'Gestão de Clubes',
    familyAccounts: 'Contas Família',
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard setCurrentView={setCurrentView} />;
      case 'accounts':
        return <AccountManager 
                  accounts={accounts}
                  onAddAccount={addAccount}
                  onUpdateAccount={updateAccount}
                  onDeleteAccount={deleteAccount}
               />;
      case 'issuance':
        return <IssuanceManager
                  issuances={issuances} 
                  accounts={accounts}
                  programs={programs}
                  onAddIssuance={addIssuance}
                  onDeleteIssuance={deleteIssuance}
               />;
      case 'cashflow':
        return <CashFlow transactions={cashFlow} />;
      case 'billing':
        return <Billing 
                  billingTransactions={billing}
                  cards={cards}
                />;
      case 'clubs':
        return <ClubManager 
                  clubs={clubs}
                  accounts={accounts}
                  programs={programs}
                  onAddClub={addClub}
                  onUpdateClub={updateClub}
                  onDeleteClub={deleteClub}
                />;
      case 'familyAccounts':
        return <FamilyAccountManager 
                  familyAccounts={familyAccounts}
                  accounts={accounts}
                  onAddFamilyAccount={addFamilyAccount}
                  onUpdateFamilyAccount={updateFamilyAccount}
                  onDeleteFamilyAccount={deleteFamilyAccount}
                />;
      default:
        return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  if (!isAuthenticated) {
    if (authMode === 'login') {
      return <Login onLogin={handleLogin} onSwitchToRegister={() => setAuthMode('register')} />;
    }
    return <Register onRegister={handleRegister} onSwitchToLogin={() => setAuthMode('login')} />;
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-200">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isSidebarOpen={isSidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={viewTitles[currentView]} 
          onMenuClick={() => setSidebarOpen(!isSidebarOpen)}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
