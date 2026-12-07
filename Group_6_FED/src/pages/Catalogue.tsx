import ComicsTable from "../components/ComicsTable";
import { mockComics } from "../types";
// ^^WILL BE MODIFIED TO:
// import { useAppContext } from "../context/AppContext"
// or something like that

// const { comics } = useAppContext();

const Catalogue = () => {
  return (
    <>
      <h1>Catalogue</h1>
      <ComicsTable comics={mockComics} />
    </>
  );
};

export default Catalogue;
