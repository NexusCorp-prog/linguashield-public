import { useJwtPayload } from '../hooks/useJwtPayload';
import FileUpload from './FileUpload';
import AnalysisDashboard from './AnalysisDashboard';
import ScriptGenerator from './ScriptGenerator';
import ChecklistManager from '../modules/linguashield/ChecklistManager';
import RepoScanner from '../modules/linguashield/RepoScanner';
import StatsDashboard from './StatsDashboard';
import CompareView from './CompareView';

export default function Dashboard() {
    const payload = useJwtPayload();
    const plan = payload?.plan || 'standard';
    return (
        <div className="space-y-8">
            <FileUpload />
            <AnalysisDashboard />
            <ScriptGenerator />
            {plan === 'legal_pro' && <ChecklistManager />}
            {(plan === 'devsec_pro' || plan === 'legal_pro') && <RepoScanner />}
            <StatsDashboard />
            {plan === 'legal_pro' && <CompareView />}
        </div>
    );
}