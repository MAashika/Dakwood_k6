import { htmlReport } from './bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

export function handleSummary(data) {

    const reportName = 'Stress Test.html';

    return {
        [reportName]: htmlReport(data),
    };
}