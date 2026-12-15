import { useState, useMemo } from "react";
import ComicsTable from "../components/catalogue/ComicsTable";
import { COMIC_CATEGORIES, COMIC_CONDITIONS } from "../types";
import type { ComicCategory, ComicCondition, ComicBook } from "../types";
import { Input, NativeSelect, Button } from "@chakra-ui/react";
import styles from "./Catalogue.module.css";

import ComicDetailsDialog from "../components/catalogue/ComicDetailsDialog";
import ComicFormDialog from "../components/catalogue/ComicFormDialog";
import DataLoading from "../components/ui/DataLoading";

import { useAppContext } from "../context/useAppContext";

const Catalogue = () => {
  const { comics, isLoading, setComics } = useAppContext();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ComicCategory | "">("");
  const [condition, setCondition] = useState<ComicCondition | "">("");

  const [selectedComic, setSelectedComic] = useState<ComicBook | null>(null);

  const [formOpen, setFormOpen] = useState(false);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setCondition("");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return comics.filter(
      (c) =>
        (q === "" ||
          c.title.toLowerCase().includes(q) ||
          c.author.toLowerCase().includes(q)) &&
        (category === "" || c.category === category) &&
        (condition === "" || c.condition === condition),
    );
  }, [comics, search, category, condition]);

  return (
    <div className={styles.catalogue}>
      <header className={styles.header}>
        <h1 className={styles.title}>Catalogue</h1>
        <Button disabled={isLoading} onClick={() => setFormOpen(true)}>
          Add comic
        </Button>
      </header>

      {isLoading ? (
        <DataLoading />
      ) : (
        <>
      <div className={styles.filters}>
        <Input
          placeholder="Search title / author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <NativeSelect.Root>
          <NativeSelect.Field
            value={category}
            onChange={(e) => setCategory(e.target.value as ComicCategory | "")}
          >
            <option value="">All categories</option>
            {COMIC_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <NativeSelect.Root>
          <NativeSelect.Field
            value={condition}
            onChange={(e) =>
              setCondition(e.target.value as ComicCondition | "")
            }
          >
            <option value="">All conditions</option>
            {COMIC_CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>

        <Button variant="outline" onClick={clearFilters}>
          Clear all filters
        </Button>
      </div>

      <ComicsTable comics={filtered} onSelect={setSelectedComic} />

      <ComicDetailsDialog
        comic={selectedComic}
        open={selectedComic !== null}
        onClose={() => setSelectedComic(null)}
      />

      <ComicFormDialog
        comic={null}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={(comic) => setComics((current) => [comic, ...current])}
      />
        </>
      )}
    </div>
  );
};

export default Catalogue;
