'use client';

import { useState } from 'react';
import { CopyCard } from './copy-card';

export function CopyGenerator() {
    const [url, setUrl] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const isValidUrl = url.startsWith('https://www.netlify.com/changelog/');

    async function handleGenerate(e) {
        e.preventDefault();
        if (!isValidUrl) return;

        setLoading(true);
        setError(null);
        setResults(null);

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to generate copy');
            }

            const data = await response.json();
            setResults(data.results);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col gap-8">
            <form onSubmit={handleGenerate} className="flex flex-col gap-4">
                <label htmlFor="changelog-url" className="text-sm font-medium text-white/70">
                    Changelog URL
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        id="changelog-url"
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://www.netlify.com/changelog/..."
                        className="flex-1 px-4 py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                    />
                    <button
                        type="submit"
                        disabled={!isValidUrl || loading}
                        className="btn whitespace-nowrap"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <Spinner />
                                Generating...
                            </span>
                        ) : (
                            'Generate Copy'
                        )}
                    </button>
                </div>
                {url && !isValidUrl && (
                    <p className="text-sm text-amber-400/80">
                        Please enter a valid Netlify changelog URL (https://www.netlify.com/changelog/...)
                    </p>
                )}
            </form>

            {error && (
                <div className="px-4 py-3 text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg">
                    {error}
                </div>
            )}

            {results && (
                <div className="flex flex-col gap-6">
                    <h2>Generated Copy</h2>
                    <div className="flex flex-col gap-6">
                        {results.map((result, index) => (
                            <CopyCard
                                key={index}
                                index={index + 1}
                                xCopy={result.x}
                                linkedinCopy={result.linkedin}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function Spinner() {
    return (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
        </svg>
    );
}
