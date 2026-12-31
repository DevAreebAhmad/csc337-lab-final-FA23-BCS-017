import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "@/components/BookingForm";

test("shows a validation message for empty input and does not submit", async () => {
  const onSubmit = jest.fn();
  render(<BookingForm onSubmit={onSubmit} />);
  await userEvent.click(screen.getByRole("button", { name: /book/i }));
  expect(screen.getByRole("alert")).toHaveTextContent("Please enter a clinic slot ID.");
  expect(onSubmit).not.toHaveBeenCalled();
});

test("shows the API 409 message next to the form", () => {
  render(<BookingForm onSubmit={jest.fn()} apiError="Conflict: Slot already taken." />);
  expect(screen.getByTestId("api-error")).toHaveTextContent("Slot already taken");
});
