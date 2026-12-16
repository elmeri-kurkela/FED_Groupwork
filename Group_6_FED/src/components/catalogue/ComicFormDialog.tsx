import {
  CloseButton,
  Dialog,
  Field,
  Portal,
  Input,
  Button,
  NativeSelect,
} from "@chakra-ui/react";
import React, { useState } from "react";
import type { ComicBook, ComicCategory, ComicCondition } from "../../types";
import { COMIC_CATEGORIES, COMIC_CONDITIONS } from "../../types";
import styles from "./ComicFormDialog.module.css";

interface ComicFormDialogProps {
  comic: ComicBook | null;
  open: boolean;
  onClose: () => void;
  onSave: (comic: ComicBook) => void;
}

interface FormValues {
  title: string;
  author: string;
  publisher: string;
  publicationYear: string;
  condition: ComicCondition;
  price: string;
  category: ComicCategory;
  stock: string;
}

const emptyValues: FormValues = {
  title: "",
  author: "",
  publisher: "",
  publicationYear: "",
  condition: COMIC_CONDITIONS[0],
  price: "",
  category: COMIC_CATEGORIES[0],
  stock: "1",
};

const toFormValues = (c: ComicBook): FormValues => ({
  ...c,
  publicationYear: String(c.publicationYear),
  price: String(c.price),
  stock: String(c.stock),
});

type FormErrors = Partial<Record<keyof FormValues, string>>;

const validate = (v: FormValues): FormErrors => {
  const errors: FormErrors = {};
  const year = Number(v.publicationYear);
  const price = Number(v.price);
  const stock = Number(v.stock);

  if (!v.title.trim()) errors.title = "Title is required";
  if (!v.author.trim()) errors.author = "Author is required";
  if (!v.publisher.trim()) errors.publisher = "Publisher is required";
  if (!Number.isInteger(year) || year < 1800 || year > new Date().getFullYear())
    errors.publicationYear = "Enter a valid year";
  if (!(price > 0)) errors.price = "Price must be greater than 0";
  if (!Number.isInteger(stock) || stock < 0)
    errors.stock = "Stock must be 0 or more";

  return errors;
};

interface ComicFormBodyProps {
  comic: ComicBook | null;
  onClose: () => void;
  onSave: (comic: ComicBook) => void;
}

function ComicFormBody({ comic, onClose, onSave }: ComicFormBodyProps) {
  const isEdit = comic !== null;
  const [values, setValues] = useState<FormValues>(
    comic ? toFormValues(comic) : emptyValues,
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Stops the browser from reloading page
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // If errors are found

    onSave({
      id: comic?.id ?? crypto.randomUUID(), // New comics get a unique ID. Existing id does not change.
      title: values.title.trim(),
      author: values.author.trim(),
      publisher: values.publisher.trim(),
      publicationYear: Number(values.publicationYear),
      condition: values.condition,
      price: Number(values.price),
      category: values.category,
      stock: Number(values.stock),
    });
    onClose();
  };

  return (
    <>
      <Dialog.Header>
        <Dialog.Title className={styles.title}>
          {isEdit ? "Edit comic" : "Add comic"}
        </Dialog.Title>
      </Dialog.Header>
      <Dialog.Body>
        <form
          id="comic-form"
          className={styles.formFields}
          onSubmit={handleSubmit}
        >
          <Field.Root required invalid={!!errors.title}>
            <Field.Label className={styles.fieldLabel}>Title</Field.Label>
            <Input
              id="comic-title"
              className={styles.input}
              type="text"
              value={values.title}
              onChange={handleChange("title")}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "comic-title-error" : undefined}
            />
            <Field.ErrorText
              id="comic-title-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.title}
            </Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.author}>
            <Field.Label className={styles.fieldLabel}>Author</Field.Label>
            <Input
              id="comic-author"
              className={styles.input}
              type="text"
              value={values.author}
              onChange={handleChange("author")}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "comic-author-error" : undefined}
            />
            <Field.ErrorText
              id="comic-author-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.author}
            </Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.publisher}>
            <Field.Label className={styles.fieldLabel}>Publisher</Field.Label>
            <Input
              id="comic-publisher"
              className={styles.input}
              type="text"
              value={values.publisher}
              onChange={handleChange("publisher")}
              aria-invalid={!!errors.title}
              aria-describedby={
                errors.title ? "comic-publisher-error" : undefined
              }
            />
            <Field.ErrorText
              id="comic-publisher-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.publisher}
            </Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.publicationYear}>
            <Field.Label className={styles.fieldLabel}>
              Publication year
            </Field.Label>
            <Input
              id="comic-year"
              className={styles.input}
              value={values.publicationYear}
              type="number"
              onChange={handleChange("publicationYear")}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "comic-year-error" : undefined}
            />
            <Field.ErrorText
              id="comic-year-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.publicationYear}
            </Field.ErrorText>
          </Field.Root>

          <Field.Root>
            <Field.Label className={styles.fieldLabel}>Condition</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field
                id="comic-condition"
                className={styles.selectField}
                value={values.condition}
                onChange={handleChange("condition")}
              >
                {COMIC_CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>

          <Field.Root required invalid={!!errors.price}>
            <Field.Label className={styles.fieldLabel}>Price</Field.Label>
            <Input
              id="comic-price"
              className={styles.input}
              value={values.price}
              type="number"
              step="0.01"
              onChange={handleChange("price")}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "comic-price-error" : undefined}
            />
            <Field.ErrorText
              id="comic-price-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.price}
            </Field.ErrorText>
          </Field.Root>

          <Field.Root>
            <Field.Label className={styles.fieldLabel}>Category</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field
                id="comic-category"
                className={styles.selectField}
                value={values.category}
                onChange={handleChange("category")}
              >
                {COMIC_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>

          <Field.Root required invalid={!!errors.stock}>
            <Field.Label className={styles.fieldLabel}>Stock</Field.Label>
            <Input
              id="comic-stock"
              className={styles.input}
              value={values.stock}
              type="number"
              onChange={handleChange("stock")}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "comic-stock-error" : undefined}
            />
            <Field.ErrorText
              id="comic-stock-error"
              className={styles.errorText}
              role="alert"
            >
              {errors.stock}
            </Field.ErrorText>
          </Field.Root>
        </form>
      </Dialog.Body>
      <Dialog.Footer className={styles.footer}>
        <Dialog.ActionTrigger asChild>
          <Button variant="outline" className={styles.cancelButton}>
            Cancel
          </Button>
        </Dialog.ActionTrigger>
        <Button type="submit" form="comic-form" className={styles.submitButton}>
          Save
        </Button>
      </Dialog.Footer>
    </>
  );
}

export default function ComicFormDialog({
  comic,
  open,
  onClose,
  onSave,
}: ComicFormDialogProps) {
  const formKey = `${open ? "open" : "closed"}-${comic?.id ?? "new"}`;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content className={styles.content}>
            {open && (
              <ComicFormBody
                key={formKey}
                comic={comic}
                onClose={onClose}
                onSave={onSave}
              />
            )}
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Close comic form" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
