
import { Tab, TabId } from './types';
import { ScaleIcon, BeakerIcon, DocumentTextIcon, ChartBarIcon, WrenchScrewdriverIcon, CircleStackIcon } from './components/common/Icons';

export const TABS: Tab[] = [
  { id: TabId.LEGAL_ANALYSIS, label: 'Legal Analysis', icon: ScaleIcon },
  { id: TabId.CASE_RESEARCH, label: 'Case Research', icon: BeakerIcon },
  { id: TabId.DOCUMENT_ANALYSIS, label: 'Document Analysis', icon: DocumentTextIcon },
  { id: TabId.ANALYTICS_DASHBOARD, label: 'Analytics', icon: ChartBarIcon },
  { id: TabId.LEGAL_TOOLS, label: 'Legal Tools', icon: WrenchScrewdriverIcon },
  { id: TabId.SYSTEM_MANAGEMENT, label: 'System', icon: CircleStackIcon },
];
