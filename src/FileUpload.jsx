
import { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FileUpload({ onFileSelect, file }) {
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            const validTypes = ['.txt', '.md', '.pdf', '.docx', '.doc'];
            const fileExtension = '.' + droppedFile.name.split('.').pop().toLowerCase();

            if (validTypes.includes(fileExtension) || droppedFile.name.endsWith('.pdf') || droppedFile.name.endsWith('.docx') || droppedFile.name.endsWith('.doc')) {
                onFileSelect(droppedFile);
            } else {
                alert('Please upload supported files (TXT, MD, PDF, DOCX, DOC).');
            }
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <div
            className={`relative w-full p-8 border-2 border-dashed rounded-xl transition-all duration-300 ${dragActive
                    ? 'border-blue-500 bg-blue-500/10'
                    : file
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-slate-700 hover:border-blue-500 hover:bg-slate-800'
                }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleChange}
                accept=".txt,.md,.pdf,.docx,.doc"
            />

            <div className="flex flex-col items-center justify-center text-center">
                {file ? (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                        <CheckCircle className="w-12 h-12 text-green-500 mb-3 mx-auto" />
                        <p className="text-lg font-medium text-green-400">{file.name}</p>
                        <p className="text-sm text-green-500/80 mt-1">Ready for analysis</p>
                    </motion.div>
                ) : (
                    <>
                        <UploadCloud className={`w-12 h-12 mb-3 mx-auto ${dragActive ? 'text-blue-500' : 'text-slate-500'}`} />
                        <p className="text-lg font-medium text-slate-300">
                            Drag & Drop your BRD/PRD here
                        </p>
                        <p className="text-sm text-slate-500 mt-2">
                            Supports .txt, .md, .pdf, .docx, .doc
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
