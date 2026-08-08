import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Counter from "../Counter";

describe("Counter Component", () => {
  test("starts with count 0", () => {
    render(<Counter />);

    expect(
      screen.getByTestId("count")
    ).toHaveTextContent("0");
  });

  test("increments count when clicked", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const incrementButton =
      screen.getByRole("button", {
        name: "Increment",
      });

    await user.click(incrementButton);

    expect(
      screen.getByTestId("count")
    ).toHaveTextContent("1");
  });

  test("increments multiple times", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    const incrementButton =
      screen.getByRole("button", {
        name: "Increment",
      });

    await user.click(incrementButton);
    await user.click(incrementButton);
    await user.click(incrementButton);

    expect(
      screen.getByTestId("count")
    ).toHaveTextContent("3");
  });

  test("decrements count when clicked", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(
      screen.getByRole("button", {
        name: "Increment",
      })
    );

    await user.click(
      screen.getByRole("button", {
        name: "Decrement",
      })
    );

    expect(
      screen.getByTestId("count")
    ).toHaveTextContent("0");
  });
});