import React, { useState } from 'react';
import { TabId } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import TabNavigation from './components/TabNavigation';
import LegalAnalysisTab from './components/tabs/LegalAnalysisTab';
import CaseResearchTab from './components/tabs/CaseResearchTab';
import DocumentAnalysisTab from './components/tabs/DocumentAnalysisTab';
import AnalyticsDashboardTab from './components/tabs/AnalyticsDashboardTab';
import LegalToolsTab from './components/tabs/LegalToolsTab';
import SystemManagementTab from './components/tabs/SystemManagementTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.LEGAL_ANALYSIS);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case TabId.LEGAL_ANALYSIS:
        return <LegalAnalysisTab />;
      case TabId.CASE_RESEARCH:
        return <CaseResearchTab />;
      case TabId.DOCUMENT_ANALYSIS:
        return <DocumentAnalysisTab />;
      case TabId.ANALYTICS_DASHBOARD:
        return <AnalyticsDashboardTab />;
      case TabId.LEGAL_TOOLS:
        return <LegalToolsTab />;
      case TabId.SYSTEM_MANAGEMENT:
        return <SystemManagementTab />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-primary text-light font-sans">
      <Header onMenuClick={() => setIsNavOpen(!isNavOpen)} />
      <div className="flex flex-1 overflow-hidden">
        <TabNavigation
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isNavOpen}
          setIsOpen={setIsNavOpen}
        />
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {renderActiveTab()}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;