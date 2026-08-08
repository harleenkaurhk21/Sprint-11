import { render, screen } from "@testing-library/react";
import Header from "../Header";

describe("Header Component", () => {
  test("renders without crashing", () => {
    render(<Header />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  test("renders Cine-Stream logo text", () => {
    render(<Header />);

    expect(screen.getByText("Cine-Stream")).toBeInTheDocument();
  });

  test("renders Home navigation link", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Home" })
    ).toBeInTheDocument();
  });

  test("renders Favorites navigation link", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Favorites" })
    ).toBeInTheDocument();
  });
});
