import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import MovieList from "../MovieList";

describe("MovieList Component", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders loading state", () => {
    global.fetch = jest.fn(
      () => new Promise(() => {})
    );

    render(<MovieList />);

    expect(
      screen.getByText("Loading movies...")
    ).toBeInTheDocument();
  });

  test("renders movies after successful fetch", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => [
          {
            id: 1,
            title: "Inception",
          },
          {
            id: 2,
            title: "Interstellar",
          },
        ],
      })
    );

    render(<MovieList />);

    expect(
      await screen.findByText("Inception")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Interstellar")
    ).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/movies"
    );
  });

  test("renders empty state when no movies exist", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => [],
      })
    );

    render(<MovieList />);

    expect(
      await screen.findByText("No movies found.")
    ).toBeInTheDocument();
  });

  test("renders error when fetch fails", async () => {
    global.fetch = jest.fn(() =>
      Promise.reject(
        new Error("Network request failed")
      )
    );

    render(<MovieList />);

    await waitFor(() => {
      expect(
        screen.getByRole("alert")
      ).toHaveTextContent(
        "Network request failed"
      );
    });
  });

  test("renders error when server returns failure response", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        json: async () => ({}),
      })
    );

    render(<MovieList />);

    await waitFor(() => {
      expect(
        screen.getByRole("alert")
      ).toHaveTextContent(
        "Failed to fetch movies"
      );
    });
  });
});