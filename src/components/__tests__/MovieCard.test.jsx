import {
  render,
  screen,
} from "@testing-library/react";

import MovieCard from "../MovieCard";

const movie = {
  id: 1,
  title: "Inception",
  poster_path: "/inception.jpg",
  release_date: "2010-07-16",
  vote_average: 8.8,
};

describe("MovieCard Component", () => {
  test("renders without crashing", () => {
    render(<MovieCard movie={movie} />);

    expect(
      screen.getByRole("article")
    ).toBeInTheDocument();
  });

  test("renders movie title", () => {
    render(<MovieCard movie={movie} />);

    expect(
      screen.getByRole("heading", {
        name: "Inception",
      })
    ).toBeInTheDocument();
  });

  test("renders release year", () => {
    render(<MovieCard movie={movie} />);

    expect(
      screen.getByText("Release Year: 2010")
    ).toBeInTheDocument();
  });

  test("renders movie rating", () => {
    render(<MovieCard movie={movie} />);

    expect(
      screen.getByText("Rating: 8.8")
    ).toBeInTheDocument();
  });

  test("renders movie poster", () => {
    render(<MovieCard movie={movie} />);

    expect(
      screen.getByRole("img", {
        name: "Inception",
      })
    ).toBeInTheDocument();
  });
});