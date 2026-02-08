
import { useState, useEffect } from 'react';
import FileUpload from './FileUpload';
import Preview from './Preview';
import { PlayCircle, ShieldCheck, Activity, Target, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import * as mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';

// Import worker via URL for Vite
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Set worker source
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// Simplified Logic from original app.js
const processContent = (projectName, text) => {
  const overview = text.substring(0, 300) + "...";
  let levels = "- **Unit Testing**: Performed by devs.\n- **SIT**: End-to-end validation.";

  if (text.toLowerCase().includes("api")) levels += "\n- **API Testing**: Postman/RestAssured validation.";
  if (text.toLowerCase().includes("mobile")) levels += "\n- **Mobile Testing**: iOS/Android validation.";

  let tools = "Selenium (Web)";
  if (text.toLowerCase().includes("react") || text.toLowerCase().includes("modern")) tools = "Playwright (Modern Web)";
  if (text.toLowerCase().includes("mobile") || text.toLowerCase().includes("app")) tools += ", Appium (Mobile)";

  const scopeLines = text.split('\n').filter(l => l.includes('-') || l.includes('*')).slice(0, 5).join('\n| ');
  const inScope = (scopeLines && scopeLines.length > 10) ? scopeLines : "Core Logic, User Login, Admin Dashboard";
  const outScope = "Performance Testing (unless specified), Hardware compatibility";

  const urlMatch = text.match(/https?:\/\/[^\s]+/);
  const envUrl = urlMatch ? urlMatch[0] : "[To Be Defined in Kickoff (No URL found in BRD)]";

  let risks = "- **Incomplete Requirements**: Mitigate via Shift-Left.";
  if (text.toLowerCase().includes("payment") || text.toLowerCase().includes("money")) {
    risks += "\n- **Financial Accuracy**: High impact risk. Mitigate with rigorous data validation.";
  }

  const template = `# Enterprise Test Plan: ${projectName}

## 1. Introduction & Executive Summary
### 1.1 Document Purpose
This document defines the scope, approach, resources, and schedule of testing for **${projectName}**.

### 1.2 Project Overview
${overview}

### 1.3 Roles and Responsibilities
| Role | Responsibility |
|------|----------------|
| **QA Lead** | Manage daily execution, defect triage, and reporting. |
| **QA Engineer (Manual)** | Write and execute test cases, report defects. |
| **Automation Engineer** | Design, develop, and maintain metrics. |

## 2. Test Strategy
### 2.1 Testing Levels
${levels}

### 2.2 Automation Strategy
- **Toolstack**: ${tools}

## 3. Scope of Testing
| In-Scope | Out-of-Scope |
|----------|--------------|
| ${inScope} | ${outScope} |

## 4. Environment & Data
- **URL**: ${envUrl}
- **Data**: Synthetic data generation recommended.

## 5. Risks & Mitigation
${risks}
`;

  return template;
};

export default function App() {
  const [projectName, setProjectName] = useState('');
  const [file, setFile] = useState(null);
  const [generatedPlan, setGeneratedPlan] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  // 0: Idle, 1: File Parsed, 2: Scope, 3: Strategy, 4: Risk, 5: Template (Done)
  const [processStep, setProcessStep] = useState(0);

  useEffect(() => {
    if (file) {
      setProcessStep(1);
      setGeneratedPlan('');
      setError('');
    } else {
      setProcessStep(0);
    }
  }, [file]);

  const readFileContent = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      const fileExt = file.name.split('.').pop().toLowerCase();

      if (fileExt === 'pdf') {
        reader.onload = async (e) => {
          try {
            const typedarray = new Uint8Array(e.target.result);
            const pdf = await pdfjsLib.getDocument(typedarray).promise;
            let fullText = '';
            for (let i = 1; i <= pdf.numPages; i++) {
              const page = await pdf.getPage(i);
              const textContent = await page.getTextContent();
              const pageText = textContent.items.map(item => item.str).join(' ');
              fullText += pageText + '\n';
            }
            resolve(fullText);
          } catch (err) {
            reject("Failed to parse PDF: " + err.message);
          }
        };
        reader.readAsArrayBuffer(file);
      } else if (fileExt === 'docx') {
        reader.onload = async (e) => {
          try {
            const arrayBuffer = e.target.result;
            const result = await mammoth.extractRawText({ arrayBuffer: arrayBuffer });
            resolve(result.value);
          } catch (err) {
            reject("Failed to parse DOCX: " + err.message);
          }
        };
        reader.readAsArrayBuffer(file);
      } else if (fileExt === 'doc') {
        // Attempt basic binary read or warn
        reject("Legacy .doc format is binary and not fully supported in browser. Please save as .docx or .pdf.");
      } else {
        // Text or Markdown
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsText(file);
      }

      reader.onerror = () => reject("Error reading file");
    });
  };

  const handleGenerate = async () => {
    if (!file) return;
    setIsGenerating(true);
    setError('');

    // Step 2: Scope Analysis (Simulated start)
    setProcessStep(2);

    try {
      // Parse File
      const content = await readFileContent(file);
      if (!content || content.trim().length === 0) {
        throw new Error("File content appears empty or could not be parsed.");
      }

      // Artificial delay to show "Scope Analysis" checking off
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessStep(3); // Strategy

      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessStep(4); // Risk

      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessStep(5); // Template

      const plan = processContent(projectName || 'Project X', content);
      setGeneratedPlan(plan);
      setProcessStep(6); // Final Done State

    } catch (err) {
      setError(err.message || "An error occurred during generation.");
      console.error(err);
      setProcessStep(1); // Reset to file loaded only
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setProjectName('');
    setGeneratedPlan('');
    setProcessStep(0);
    setError('');
  };

  const steps = [
    { id: 1, label: "Requirements Parsed" },
    { id: 2, label: "Scope Analysis" },
    { id: 3, label: "Strategy Selection" },
    { id: 4, label: "Risk Assessment" },
    { id: 5, label: "Template Generation" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-8 font-sans text-slate-100 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12 animate-fade-in relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-blue-900/30 ring-1 ring-blue-700/50 rounded-full mb-4 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight drop-shadow-sm">
            Enterprise QA Strategy Generator v2
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Transform raw requirements into comprehensive, audit-ready Test Plans instantly using our Heuristic Engine.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Input Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 p-6 rounded-xl shadow-xl border border-slate-800 backdrop-blur-sm relative">
              <button
                onClick={handleReset}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white transition-colors"
                title="Reset Project"
              >
                <RefreshCw size={18} />
              </button>

              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-100">
                <Target className="w-5 h-5 text-blue-400" />
                1. Project Definition
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g. NextGen POS System"
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none text-white placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Requirement Document (BRD/PRD)</label>
                  <FileUpload onFileSelect={setFile} file={file} />
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-900/20 border border-red-800 rounded-lg flex items-center gap-3 text-red-200 animate-slide-up">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={!file || isGenerating}
              className={`w-full py-4 px-6 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg transform active:scale-95 ${!file || isGenerating
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-900/20 hover:shadow-blue-900/40'
                }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Requirements...
                </>
              ) : (
                <>
                  <PlayCircle className="w-6 h-6" />
                  Generate Comprehensive Plan
                </>
              )}
            </button>
          </div>

          {/* Sidebar / Checklist */}
          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-xl shadow-xl border border-slate-800 sticky top-8">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-100">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                QA Verification Process
              </h2>
              <div className="space-y-4">
                {steps.map((step) => {
                  const isDone = processStep >= step.id; // Correct incremental logic
                  const isCurrent = processStep === step.id - 1 && isGenerating; // Spinner logic (optional)

                  return (
                    <div key={step.id} className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-slate-800/50">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isDone
                          ? 'bg-green-500 border-green-500 text-white shadow-[0_0_10px_rgba(34,197,94,0.4)] scale-100'
                          : 'border-slate-700 text-transparent bg-slate-800 scale-90'
                        }`}>
                        <CheckCircle size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium transition-colors duration-300 ${isDone ? 'text-slate-200' : 'text-slate-500'}`}>
                          {step.label}
                        </span>
                        {isCurrent && (
                          <span className="text-xs text-blue-400 animate-pulse">Processing...</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Output Area */}
        {generatedPlan && <Preview content={generatedPlan} />}
      </div>
    </div>
  );
}
