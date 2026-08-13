// _tests_/EcommerceRouter.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import EcommerceApp from "./EcommerceApp";

describe("EcommerceApp Routing", () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <EcommerceApp />
      </BrowserRouter>
    );
  });

  test("renders Home page initially", () => {
    expect(screen.getByText("Welcome to ShopZone")).toBeInTheDocument();
  });

  test("navigates to Products page", () => {
    fireEvent.click(screen.getByText("Products"));
    expect(screen.getByText("Available Products")).toBeInTheDocument();
  });

  test("navigates to Cart page", () => {
    fireEvent.click(screen.getByText("Cart"));
    expect(screen.getByText("Your Shopping Cart")).toBeInTheDocument();
  });

  test("renders NavLinks correctly", () => {
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByText("Cart")).toBeInTheDocument();
  });

  test("active NavLink gets 'active' class", () => {
    const link = screen.getByText("Home");
    expect(link.classList.contains("active")).toBe(true);
  });
});