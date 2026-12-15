import { useState, useMemo } from "react";
import ComicsTable from "../components/catalogue/ComicsTable";
import DeleteComicDialog from "../components/catalogue/DeleteComicDialog";
import { COMIC_CATEGORIES, COMIC_CONDITIONS } from "../types";
import type { ComicCategory, ComicCondition, ComicBook } from "../types";
import { Input, NativeSelect, Button } from "@chakra-ui/react";
import { LuPlus } from "react-icons/lu";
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
  const [editingComic, setEditingComic] = useState<ComicBook | null>(null);

  const [comicToDelete, setComicToDelete] = useState<ComicBook | null>(null);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setCondition("");
  };

  const openAddForm = () => {
    setEditingComic(null);
    setFormOpen(true);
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
        <div>
          <p className={styles.eyebrow}>Inventory</p>
          <h1 className={styles.title}>Catalogue</h1>
          <p className={styles.description}>
            Browse the second-hand comic collection, and add or edit comics.
          </p>
        </div>

        <Button
          className={styles.addButton}
          disabled={isLoading}
          onClick={openAddForm}
        >
          <LuPlus aria-hidden="true" />
          Add comic
        </Button>
      </header>

      {isLoading ? (
        <DataLoading />
      ) : (
        <>
      <div className={styles.filters}>
        <Input
          className={styles.searchInput}
          placeholder="Search title / author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <NativeSelect.Root>
          <NativeSelect.Field
            className={styles.selectField}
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
            className={styles.selectField}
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

        <Button
          variant="outline"
          className={styles.clearButton}
          onClick={clearFilters}
        >
          Clear filters
        </Button>
      </div>

      <p className={styles.summary}>
        Showing {filtered.length} of {comics.length} comics
      </p>

      <ComicsTable comics={filtered} onSelect={setSelectedComic} />

      <ComicDetailsDialog
        comic={selectedComic}
        open={selectedComic !== null}
        onClose={() => setSelectedComic(null)}
        onEdit={(comic) => {
          setSelectedComic(null);
          setEditingComic(comic);
          setFormOpen(true);
        }}
        onDelete={(comic) => {
          setSelectedComic(null);
          setComicToDelete(comic);
        }}
      />

      <ComicFormDialog
        comic={editingComic}
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={(comic) =>
          setComics((current) =>
            editingComic
              ? current.map((c) => (c.id === comic.id ? comic : c))
              : [comic, ...current],
          )
        }
      />

      <DeleteComicDialog
        comic={comicToDelete}
        open={comicToDelete !== null}
        onClose={() => setComicToDelete(null)}
        onConfirm={(comic) =>
          setComics((current) => current.filter((c) => c.id !== comic.id))
        }
      />
        </>
      )}
    </div>
  );
};

export default Catalogue;
