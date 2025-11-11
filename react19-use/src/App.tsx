import './App.css'
import {Suspense} from "react"
import TestFetch from './components/TestFetch'
import {ErrorBoundary} from "react-error-boundary"
import CocktailsList from './components/CocktailList'

function App() {

  return (
    <>
      {/*<TestFetch />*/}
      <ErrorBoundary>
        <Suspense>
          <CocktailsList />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
