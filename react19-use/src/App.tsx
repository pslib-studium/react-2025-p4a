import './App.css'
import {Suspense, useState} from "react"
import TestFetch from './components/TestFetch'
import { ErrorBoundary } from "react-error-boundary"
import CocktailsList, {type CocktailsApiResponse} from './components/CocktailList'

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState<string | null>(null);
  const [promise, setPromise] = useState<Promise<CocktailsApiResponse> | null>(null);

  const handleSearch = () => {
    const term = searchTerm.trim();
    if (!term) return;
    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`;
    setQuery(term);
    setPromise(fetch(url).then((r) => r.json()));
  };

  const handleKeyUp: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>React 19: Suspense + use() – Cocktails</h1>

      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyUp={handleKeyUp}
          placeholder="Hledat koktejl..."
          style={{ padding: '0.5rem', marginRight: '0.5rem', minWidth: '220px' }}
        />
        <button onClick={handleSearch} disabled={!searchTerm.trim()} style={{ padding: '0.5rem' }}>
          Hledat
        </button>
      </div>

      {query && (
        <ErrorBoundary
          resetKeys={[query]}
          FallbackComponent={({ error, resetErrorBoundary }) => (
            <div role="alert" style={{ color: 'crimson' }}>
              <p><strong>Nepodařilo se načíst koktejly.</strong></p>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{String(error)}</pre>
              <button onClick={resetErrorBoundary} style={{ marginTop: '0.5rem' }}>Zkusit znovu</button>
            </div>
          )}
        >
          <Suspense fallback={<div>Loading cocktails...</div>}>
            <CocktailsList name={query} promise={promise} />
          </Suspense>
        </ErrorBoundary>
      )}
      {!query && <div style={{ color: '#666', fontStyle: 'italic' }}>Zadejte název koktejlu a klikněte na "Hledat"</div>}
    </div>
  );
}

export default App