import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import SearchBar from "../SearchBar";

describe("SearchBar Component", () => {
  test("renders without crashing", () => {
    render(<SearchBar />);

    expect(
      screen.getByRole("textbox", {
        name: "Search movies",
      })
    ).toBeInTheDocument();
  });

  test("renders default placeholder", () => {
    render(<SearchBar />);

    expect(
      screen.getByPlaceholderText("Search movies...")
    ).toBeInTheDocument();
  });

  test("renders custom placeholder from props", () => {
    render(
      <SearchBar placeholder="Find a movie" />
    );

    expect(
      screen.getByPlaceholderText("Find a movie")
    ).toBeInTheDocument();
  });

  test("updates value when user types", async () => {
    const user = userEvent.setup();

    render(<SearchBar />);

    const input = screen.getByRole("textbox", {
      name: "Search movies",
    });

    await user.type(input, "Avengers");

    expect(input).toHaveValue("Avengers");

    expect(
      screen.getByTestId("search-value")
    ).toHaveTextContent("Avengers");
  });
});