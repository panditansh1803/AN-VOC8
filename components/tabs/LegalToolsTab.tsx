import React, { useState, useCallback } from 'react';
import { geminiService } from '../../services/geminiService';
import { Spinner } from '../common/Spinner';
import { CalculatorIcon, ClockIcon, DocumentDuplicateIcon } from '../common/Icons';

type Tool = 'cost' | 'timeline' | 'generator';

const LegalToolsTab: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>('cost');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  // State for form inputs
  const [costInputs, setCostInputs] = useState({ summary: '', location: '', complexity: 'Medium' });
  const [timelineInputs, setTimelineInputs] = useState({ summary: '', jurisdiction: '', cooperation: 'Neutral' });
  const [docGenInputs, setDocGenInputs] = useState({ docType: 'Demand Letter', parties: '', facts: '' });

  const handleFormSubmit = useCallback(async (tool: Tool) => {
    setIsLoading(true);
    setResult('');
    setError('');

    try {
      let response = '';
      if (tool === 'cost') {
        if (!costInputs.summary || !costInputs.location) {
          setError('Please fill in all fields for the cost estimator.');
          setIsLoading(false);
          return;
        }
        response = await geminiService.estimateLegalCosts({
          caseSummary: costInputs.summary,
          location: costInputs.location,
          complexity: costInputs.complexity,
        });
      } else if (tool === 'timeline') {
        if (!timelineInputs.summary || !timelineInputs.jurisdiction) {
          setError('Please fill in all fields for the timeline projector.');
          setIsLoading(false);
          return;
        }
        response = await geminiService.projectCaseTimeline({
          caseSummary: timelineInputs.summary,
          jurisdiction: timelineInputs.jurisdiction,
          cooperation: timelineInputs.cooperation,
        });
      } else if (tool === 'generator') {
        if (!docGenInputs.parties || !docGenInputs.facts) {
          setError('Please fill in all fields for the document generator.');
          setIsLoading(false);
          return;
        }
        response = await geminiService.generateLegalDocument({
          docType: docGenInputs.docType,
          parties: docGenInputs.parties,
          facts: docGenInputs.facts,
        });
      }
      setResult(response);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [costInputs, timelineInputs, docGenInputs]);


  const renderTool = () => {
    switch (activeTool) {
      case 'cost':
        return <CostEstimator inputs={costInputs} setInputs={setCostInputs} onSubmit={() => handleFormSubmit('cost')} isLoading={isLoading}/>;
      case 'timeline':
        return <TimelineEstimator inputs={timelineInputs} setInputs={setTimelineInputs} onSubmit={() => handleFormSubmit('timeline')} isLoading={isLoading}/>;
      case 'generator':
        return <DocumentGenerator inputs={docGenInputs} setInputs={setDocGenInputs} onSubmit={() => handleFormSubmit('generator')} isLoading={isLoading}/>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-light">Legal Tools</h2>
      <div className="flex flex-wrap border-b border-secondary mb-6">
        <ToolButton icon={CalculatorIcon} label="Cost Estimator" isActive={activeTool === 'cost'} onClick={() => { setActiveTool('cost'); setResult(''); setError(''); }} />
        <ToolButton icon={ClockIcon} label="Timeline Projections" isActive={activeTool === 'timeline'} onClick={() => { setActiveTool('timeline'); setResult(''); setError(''); }} />
        <ToolButton icon={DocumentDuplicateIcon} label="Document Generators" isActive={activeTool === 'generator'} onClick={() => { setActiveTool('generator'); setResult(''); setError(''); }} />
      </div>
      <div className="bg-secondary p-6 rounded-lg shadow-lg">
        {renderTool()}
      </div>
      
      {isLoading && (
        <div className="mt-6 flex justify-center">
            <div className="flex flex-col items-center gap-2">
                <Spinner className="h-8 w-8" />
                <span className="text-sm text-slate-400">AI is working...</span>
            </div>
        </div>
      )}

      {error && <div className="mt-6 bg-red-500/20 text-red-300 p-4 rounded-lg">{error}</div>}

      {result && !isLoading && (
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">Generated Result</h3>
          <div className="bg-secondary p-6 rounded-lg shadow-lg">
            <pre className="whitespace-pre-wrap font-sans text-dark-text">{result}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

const ToolButton: React.FC<{ icon: React.ElementType, label: string, isActive: boolean, onClick: () => void }> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
      isActive ? 'border-accent text-accent' : 'border-transparent text-dark-text hover:text-light'
    }`}
  >
    <Icon className="h-5 w-5" />
    <span>{label}</span>
  </button>
);


const FormInput: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }> = ({ label, value, onChange, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-dark-text mb-2">{label}</label>
    <input type="text" value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-primary border border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent" />
  </div>
);

const FormTextarea: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder?: string; rows?: number }> = ({ label, value, onChange, placeholder, rows=3 }) => (
  <div>
    <label className="block text-sm font-medium text-dark-text mb-2">{label}</label>
    <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows} className="w-full bg-primary border border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent" />
  </div>
);

const FormSelect: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[] }> = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-dark-text mb-2">{label}</label>
    <select value={value} onChange={onChange} className="w-full bg-primary border border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent appearance-none">
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

const ActionButton: React.FC<{ onClick: () => void; isLoading: boolean; text: string }> = ({ onClick, isLoading, text}) => (
    <button onClick={onClick} disabled={isLoading} className="w-full bg-accent text-primary font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 flex items-center justify-center">
      {isLoading ? <Spinner className="h-5 w-5 mr-2" /> : null}
      {isLoading ? 'Generating...' : text}
    </button>
);

const CostEstimator: React.FC<{ inputs: any, setInputs: any, onSubmit: () => void, isLoading: boolean }> = ({ inputs, setInputs, onSubmit, isLoading }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-dark-text">Case Cost Estimator</h3>
    <FormTextarea label="Case Type / Summary" value={inputs.summary} onChange={e => setInputs({...inputs, summary: e.target.value})} placeholder="e.g., Civil litigation regarding a breach of contract..." />
    <FormInput label="Geographic Location" value={inputs.location} onChange={e => setInputs({...inputs, location: e.target.value})} placeholder="e.g., Mumbai, India or California, USA" />
    <FormSelect label="Case Complexity" value={inputs.complexity} onChange={e => setInputs({...inputs, complexity: e.target.value})} options={['Low', 'Medium', 'High']} />
    <ActionButton onClick={onSubmit} isLoading={isLoading} text="Estimate Costs" />
  </div>
);

const TimelineEstimator: React.FC<{ inputs: any, setInputs: any, onSubmit: () => void, isLoading: boolean }> = ({ inputs, setInputs, onSubmit, isLoading }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-dark-text">Case Timeline Projections</h3>
    <FormTextarea label="Case Type / Summary" value={inputs.summary} onChange={e => setInputs({...inputs, summary: e.target.value})} placeholder="e.g., Employment dispute over wrongful termination..." />
    <FormInput label="Jurisdiction" value={inputs.jurisdiction} onChange={e => setInputs({...inputs, jurisdiction: e.target.value})} placeholder="e.g., Delhi High Court" />
    <FormSelect label="Cooperation Level of Parties" value={inputs.cooperation} onChange={e => setInputs({...inputs, cooperation: e.target.value})} options={['Cooperative', 'Neutral', 'Hostile']} />
    <ActionButton onClick={onSubmit} isLoading={isLoading} text="Project Timeline" />
  </div>
);

const DocumentGenerator: React.FC<{ inputs: any, setInputs: any, onSubmit: () => void, isLoading: boolean }> = ({ inputs, setInputs, onSubmit, isLoading }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-dark-text">Legal Document Generator</h3>
    <FormSelect label="Document Type" value={inputs.docType} onChange={e => setInputs({...inputs, docType: e.target.value})} options={['Demand Letter', 'Legal Notice', 'NDA (Non-Disclosure Agreement)']} />
    <FormTextarea label="Parties Involved" value={inputs.parties} onChange={e => setInputs({...inputs, parties: e.target.value})} placeholder="e.g., John Doe (Plaintiff) vs. Acme Corp. (Defendant)" />
    <FormTextarea label="Key Facts and Terms" value={inputs.facts} onChange={e => setInputs({...inputs, facts: e.target.value})} placeholder="e.g., The contract was signed on Jan 1, 2023. The breach occurred on June 5, 2023. The amount in dispute is $10,000." rows={5} />
    <ActionButton onClick={onSubmit} isLoading={isLoading} text="Generate Document" />
  </div>
);

export default LegalToolsTab;