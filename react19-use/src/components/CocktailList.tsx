import { use, type FC } from 'react';

export type Drink = {
  idDrink: string;
  strDrink: string;
  strCategory?: string;
  strGlass?: string;
};

export type CocktailsApiResponse = {
  drinks: Drink[] | null;
};

type CocktailsListProps = {
  name: string;
  promise: Promise<CocktailsApiResponse> | null;
};

const CocktailsList: FC<CocktailsListProps> = ({ name, promise }) => {
  if (!promise) {
    return <div>Zadejte název koktejlu a klikněte na "Hledat".</div>;
  }

  // React 19: use() přímo "odbalí" Promise a v případě pendigu způsobí suspend
  const data = use(promise);

  return (
    <div>
      <h2>Výsledky pro "{name}"</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Glass</th>
          </tr>
        </thead>
        <tbody>
          {data.drinks?.length ? (
            data.drinks.map((drink) => (
              <tr key={drink.idDrink}>
                <td>{drink.strDrink}</td>
                <td>{drink.strCategory}</td>
                <td>{drink.strGlass}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3}>No cocktails found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CocktailsList;