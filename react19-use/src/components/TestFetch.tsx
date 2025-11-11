import {use, Suspense} from "react"

const Fetcher = () => {
    const data = use(fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita").then(x => x.json()));
    return <pre>{JSON.stringify(data)}</pre>
}

const TestFetch = () => {
    return (
        <Suspense fallback={<p>Waiting for cocktail...</p>}>
          <Fetcher />
        </Suspense>
    );
}

export default TestFetch;