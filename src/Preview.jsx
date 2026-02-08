
import { marked } from 'marked';
import { Download, Printer } from 'lucide-react';

export default function Preview({ content }) {
    const downloadMarkdown = () => {
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Test_Plan_Generated.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    if (!content) return null;

    return (
        <div className="mt-8 animate-slide-up">
            <div className="flex justify-between items-center mb-0 bg-slate-800 text-white p-4 rounded-t-lg shadow-lg border border-slate-700 border-b-0">
                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-100">
                    ✨ Generated Test Plan
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={downloadMarkdown}
                        className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-md text-sm text-slate-200 transition-colors border border-slate-600 hover:border-slate-500"
                    >
                        <Download size={16} /> MD
                    </button>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-md text-sm text-white transition-colors shadow-lg shadow-blue-500/20"
                    >
                        <Printer size={16} /> Print
                    </button>
                </div>
            </div>

            <div
                className="bg-slate-900 p-8 rounded-b-lg shadow-xl border border-slate-700 markdown-body prose prose-invert max-w-none text-slate-300"
                dangerouslySetInnerHTML={{ __html: marked(content) }}
            />
        </div>
    );
}
