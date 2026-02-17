import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBox = ({ onSearch }) => {
    const [term, setTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (term.trim()) {
            onSearch(term);
            setTerm('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md">
            <input
                type="text"
                placeholder="Search city..."
                className="glass-input w-full pr-12"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
            />
            <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-white/70 hover:text-white transition-colors"
            >
                <Search size={20} />
            </button>
        </form>
    );
};

export default SearchBox;
