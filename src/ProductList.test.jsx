import { render, screen, fireEvent } from "@testing-library/react";
import ProductList from "./components/ProductList";
import "@testing-library/jest-dom";
import { describe, test, expect } from "vitest";

describe("ProductList Component", () => {
  test("adds product to cart when clicked", () => {
    render(<ProductList />);

    const buttons = screen.getAllByText("Add to Cart");

    fireEvent.click(buttons[0]);

    expect(screen.getByTestId("cart-count")).toHaveTextContent(
      "Items in Cart: 1"
    );
  });
});