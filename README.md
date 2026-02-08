# Enterprise QA Strategy Generator

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-v18.3.1-blue)
![Vite](https://img.shields.io/badge/vite-v7.3.1-646CFF)
![Tailwind](https://img.shields.io/badge/tailwindcss-v3.4.17-38B2AC)

A modern, local-first web application designed to transform raw Requirement Documents (BRD/PRD) into comprehensive, audit-ready Test Plans instantly. Built with a focus on enterprise aesthetics (Dark Mode, Glassmorphism) and privacy (100% local processing).

## 🚀 Features

-   **Instant Parsing**: Extract text from `.pdf`, `.docx`, `.doc`, `.txt`, and `.md` files.
-   **Heuristic Analysis**: Automagically identifies testing scope, risk factors, and tools based on keywords (e.g., "API" -> Postman, "Mobile" -> Appium).
-   **Modern UI**: Sleek Dark Mode interface with interactive animations and real-time progress tracking.
-   **Export Options**: Download generated plans as Markdown (`.md`) or Print/Save as PDF directly.
-   **Visual Feedback**: Step-by-step verification checklist during the analysis phase.
-   **Secure & Local**: No data leaves your machine. All processing happens in the browser.

## 🛠 Tech Stack

-   **Frontend Framework**: React 18
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS (with `@tailwindcss/typography` plugin)
-   **Animations**: Framer Motion
-   **Icons**: Lucide React
-   **Document Processing**:
    -   `pdfjs-dist`: For parsing PDF documents locally.
    -   `mammoth`: For converting .docx to raw text.
    -   `marked`: For rendering the generated Markdown test plan.

## 🏗 Architecture

The application follows a client-side architecture where the parsing and heuristic logic resides entirely within the browser.

```mermaid
graph TD
    User[User / QA Lead] -->|Uploads BRD/PRD| UI[React UI / Dark Mode]
    UI -->|Drag & Drop| FileHandler[File Handler Component]
    
    subgraph "Document Processing Layer"
        FileHandler -->|Detects Type| ParserRouter{Parser Router}
        ParserRouter -->|.pdf| PDFWorker[PDF.js Worker]
        ParserRouter -->|.docx| Mammoth[Mammoth.js]
        ParserRouter -->|.txt/.md| TextFormatter[Text Reader]
    end
    
    subgraph "Core Logic"
        PDFWorker -->|Raw Text| HeuristicEngine[Heuristic Analysis Engine]
        Mammoth -->|Raw Text| HeuristicEngine
        TextFormatter -->|Raw Text| HeuristicEngine
        HeuristicEngine -->|Analyze| KeywordMatcher[Keyword & Pattern Matcher]
        KeywordMatcher -->|Generate| Strategy[Test Strategy & Scope]
    end
    
    subgraph "Output Layer"
        Strategy -->|Format| Markdown[Markdown Generator]
        Markdown -->|Render| Preview[Preview Component]
        Preview -->|Action| Print[Print / PDF Export]
        Preview -->|Action| Download[Download .md]
    end
```

## 📦 Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Sandipanassasign/AI_TestStrrategyGenerator.git
    cd AI_TestStrrategyGenerator/portal
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Locally**
    ```bash
    npm run dev
    ```
    The app will reside at `http://localhost:5173` (default Vite port).

4.  **Build for Production**
    ```bash
    npm run build
    ```
    The output will be in the `dist` folder, ready to be served by any static web server.

## 🧪 Usage Guide

1.  **Define Project**: Enter your project name (e.g., "NextGen POS").
2.  **Upload Requirements**: Drag and drop your BRD or PRD file.
3.  **Generate**: Click "Generate Comprehensive Plan".
4.  **Analyze**: Watch the heuristic engine check off the "QA Verification Process" steps.
5.  **Export**: Review the generated plan and click "Print" or "MD" to save it.

## 📝 License

This project is open-source and available under the MIT License.
