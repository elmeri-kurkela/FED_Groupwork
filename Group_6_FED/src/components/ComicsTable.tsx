import { Table, Text } from "@chakra-ui/react";
import type { ComicBook } from "../types";

interface ComicsTableProps {
  comics: ComicBook[];
  onSelect: (comic: ComicBook) => void;
}

export default function ComicsTable({ comics, onSelect }: ComicsTableProps) {
  if (comics.length === 0) {
    return <Text>There are no comics that match your filters.</Text>;
  }

  return (
    <Table.Root size="sm">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Title</Table.ColumnHeader>
          <Table.ColumnHeader>Author</Table.ColumnHeader>
          <Table.ColumnHeader>Category</Table.ColumnHeader>
          <Table.ColumnHeader>Condition</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Price</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Stock</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {comics.map((c) => (
          <Table.Row key={c.id} onClick={() => onSelect(c)} cursor="pointer">
            <Table.Cell>{c.title}</Table.Cell>
            <Table.Cell>{c.author}</Table.Cell>
            <Table.Cell>{c.category}</Table.Cell>
            <Table.Cell>{c.condition}</Table.Cell>
            <Table.Cell textAlign="end">€{c.price.toFixed(2)}</Table.Cell>
            <Table.Cell textAlign="end">{c.stock}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
