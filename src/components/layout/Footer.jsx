import React from 'react';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="mt-20 py-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="container mx-auto px-4 text-center">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                    &copy; {year} <a href="https://mafnanrisandi-portfolio.vercel.app" target="_blank" rel="noopener noreferrer" className="text-slate-900 dark:text-white font-bold hover:underline">Muhammad Afnan Risandi</a>
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                    Based on Computer Vision Assignment.
                </p>
            </div>
        </footer>
    );
}
