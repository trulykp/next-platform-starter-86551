'use client';

import { useState } from 'react';

export function CopyCard({ index, xCopy, linkedinCopy }) {
    return (
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-white/5 border-b border-white/10">
                <span className="text-sm font-semibold text-white/70">Option {index}</span>
            </div>
            <div className="flex flex-col divide-y divide-white/10">
                <CopyBlock platform="X" copy={xCopy} charLimit={280} />
                <CopyBlock platform="LinkedIn" copy={linkedinCopy} />
            </div>
        </div>
    );
}

function CopyBlock({ platform, copy, charLimit }) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(copy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = copy;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }

    return (
        <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <PlatformIcon platform={platform} />
                    <span className="text-sm font-medium text-white/60">{platform}</span>
                    {charLimit && (
                        <span className={`text-xs px-1.5 py-0.5 rounded ${
                            copy.length > charLimit
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-white/10 text-white/40'
                        }`}>
                            {copy.length}/{charLimit}
                        </span>
                    )}
                </div>
                <button
                    onClick={handleCopy}
                    className="text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all cursor-pointer"
                >
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed whitespace-pre-wrap">{copy}</p>
        </div>
    );
}

function PlatformIcon({ platform }) {
    if (platform === 'X') {
        return (
            <svg className="w-4 h-4 text-white/60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        );
    }
    return (
        <svg className="w-4 h-4 text-white/60" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}
