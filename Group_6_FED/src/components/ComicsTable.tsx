import { Table } from "@chakra-ui/react";

export default function ComicsTable() {
  return (
    <Table.Root size="sm">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Title</Table.ColumnHeader>
          <Table.ColumnHeader>Author</Table.ColumnHeader>
          <Table.ColumnHeader>Condition</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Price</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {items.map((item) => (
          <Table.Row key={item.id}>
            <Table.Cell>{item.title}</Table.Cell>
            <Table.Cell>{item.author}</Table.Cell>
            <Table.Cell>{item.condition}</Table.Cell>
            <Table.Cell textAlign="end">${item.price.toFixed(2)}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

const items = [
  // Sample data for now
  {
    id: 1,
    title: "Watchmen #1",
    author: "Alan Moore",
    publisher: "DC Comics",
    year: 1986,
    condition: "Near Mint",
    price: 120.0,
    category: "Superhero",
  },
  {
    id: 2,
    title: "Maus",
    author: "Art Spiegelman",
    publisher: "Pantheon",
    year: 1991,
    condition: "Fine",
    price: 45.5,
    category: "Graphic Novel",
  },
  {
    id: 3,
    title: "The Dark Knight Returns #1",
    author: "Frank Miller",
    publisher: "DC Comics",
    year: 1986,
    condition: "Good",
    price: 80.0,
    category: "Superhero",
  },
  {
    id: 4,
    title: "Saga #1",
    author: "Brian K. Vaughan",
    publisher: "Image Comics",
    year: 2012,
    condition: "Mint",
    price: 60.0,
    category: "Sci-Fi",
  },
  {
    id: 5,
    title: "Sandman #1",
    author: "Neil Gaiman",
    publisher: "Vertigo",
    year: 1989,
    condition: "Poor",
    price: 25.0,
    category: "Fantasy",
  },
];
