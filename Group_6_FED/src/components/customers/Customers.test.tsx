import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AppProvider } from "../../context/AppProvider";
import { mockCustomers } from "../../data/mockData";
import Customers from "../../pages/Customers";
import { Provider } from "../ui/provider";

async function renderCustomersPage() {
  render(
    <Provider>
      <AppProvider>
        <Customers />
      </AppProvider>
    </Provider>,
  );

  await screen.findByRole("table");
}

describe("Customers management", () => {
  it("renders the initial list of customers", async () => {
    await renderCustomersPage();

    expect(
      screen.getByRole("heading", { name: "Customers" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        `Showing ${mockCustomers.length} of ${mockCustomers.length} customers`,
      ),
    ).toBeInTheDocument();

    const table = screen.getByRole("table");
    for (const customer of mockCustomers) {
      expect(within(table).getByText(customer.name)).toBeInTheDocument();
      expect(within(table).getByText(customer.email)).toBeInTheDocument();
      expect(within(table).getByText(customer.phone)).toBeInTheDocument();
    }
  });

  it("filters customers by search query and membership status", async () => {
    const user = userEvent.setup();
    await renderCustomersPage();

    const searchInput = screen.getByLabelText(
      "Search customers by name or email",
    );
    const statusSelect = screen.getByLabelText("Filter by membership status");

    await user.type(searchInput, "laura");
    expect(screen.getByText("Showing 1 of 5 customers")).toBeInTheDocument();
    expect(screen.getByText("Laura Nieminen")).toBeInTheDocument();
    expect(screen.queryByText("Aino Virtanen")).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "mikko.korhonen@example.com");
    expect(screen.getByText("Showing 1 of 5 customers")).toBeInTheDocument();
    expect(screen.getByText("Mikko Korhonen")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: "Clear search and membership filters",
      }),
    );
    expect(screen.getByText("Showing 5 of 5 customers")).toBeInTheDocument();

    await user.selectOptions(statusSelect, "Active");
    expect(screen.getByText("Showing 3 of 5 customers")).toBeInTheDocument();
    expect(screen.getByText("Aino Virtanen")).toBeInTheDocument();
    expect(screen.getByText("Mikko Korhonen")).toBeInTheDocument();
    expect(screen.getByText("Sofia Lehtonen")).toBeInTheDocument();
    expect(screen.queryByText("Laura Nieminen")).not.toBeInTheDocument();

    await user.selectOptions(statusSelect, "Expired");
    expect(screen.getByText("Showing 1 of 5 customers")).toBeInTheDocument();
    expect(screen.getByText("Laura Nieminen")).toBeInTheDocument();

    await user.selectOptions(statusSelect, "None");
    expect(screen.getByText("Showing 1 of 5 customers")).toBeInTheDocument();
    expect(screen.getByText("Juha Mäkelä")).toBeInTheDocument();

    await user.type(searchInput, "nonexistent");
    expect(
      screen.getByText(
        "No customers match your current search or membership filter.",
      ),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Reset customer filters" }),
    );
    expect(screen.getByText("Showing 5 of 5 customers")).toBeInTheDocument();
  });

  it("blocks empty or invalid form submissions and adds a valid customer", async () => {
    const user = userEvent.setup();
    await renderCustomersPage();

    await user.click(screen.getByRole("button", { name: "Add Customer" }));
    const dialog = await screen.findByRole("dialog");

    // Empty submission should be blocked with validation messages
    await user.click(
      within(dialog).getByRole("button", { name: "Save new customer" }),
    );
    expect(
      within(dialog).getByText(
        "Please fix the highlighted fields before saving.",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("Name is required.")).toBeInTheDocument();
    expect(within(dialog).getByText("Email is required.")).toBeInTheDocument();
    expect(
      within(dialog).getByText("Phone number is required."),
    ).toBeInTheDocument();
    expect(screen.getByText("Showing 5 of 5 customers")).toBeInTheDocument();

    // Invalid format submission should also be blocked
    const nameInput = within(dialog).getByLabelText("Customer name");
    const emailInput = within(dialog).getByLabelText("Customer email");
    const phoneInput = within(dialog).getByLabelText("Customer phone");
    const membershipSelect = within(dialog).getByLabelText(
      "Customer membership status",
    );

    await user.type(nameInput, "K");
    await user.type(emailInput, "not-an-email");
    await user.type(phoneInput, "123");
    await user.click(
      within(dialog).getByRole("button", { name: "Save new customer" }),
    );

    expect(
      within(dialog).getByText("Name must be at least 2 characters."),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText("Please enter a valid email address."),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(
        "Please enter a valid phone number (at least 7 digits).",
      ),
    ).toBeInTheDocument();

    // Valid submission adds the customer and closes the dialog
    await user.clear(nameInput);
    await user.type(nameInput, "Kalle Koskinen");
    await user.clear(emailInput);
    await user.type(emailInput, "kalle.koskinen@example.com");
    await user.clear(phoneInput);
    await user.type(phoneInput, "+358 40 987 6543");
    await user.selectOptions(membershipSelect, "Expired");

    await user.click(
      within(dialog).getByRole("button", { name: "Save new customer" }),
    );

    const closedDialog = screen.queryByRole("dialog");
    if (closedDialog) {
      expect(closedDialog).toHaveAttribute("data-state", "closed");
    }
    expect(screen.queryByLabelText("Customer name")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 6 of 6 customers")).toBeInTheDocument();
    expect(screen.getByText("Kalle Koskinen")).toBeInTheDocument();
    expect(screen.getByText("kalle.koskinen@example.com")).toBeInTheDocument();
  });
});
