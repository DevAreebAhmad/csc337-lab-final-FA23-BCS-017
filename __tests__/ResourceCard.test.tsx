import { render, screen } from "@testing-library/react";
import ResourceCard from "@/components/ResourceCard";
import type { Resource } from "@/lib/types";

const slot: Resource = {
  id: "1", title: "General Physician #1", doctor: "Dr. Ayesha Khan", location: "Room 101",
  startsAt: "2027-01-04T09:00:00Z", endsAt: "2027-01-04T09:30:00Z", available: true,
};

test("shows Available for a free clinic slot", () => {
  render(<ResourceCard resource={slot} />);
  expect(screen.getByTestId("availability")).toHaveTextContent("Available");
});

test("shows Taken for a booked clinic slot", () => {
  render(<ResourceCard resource={{ ...slot, available: false }} />);
  expect(screen.getByTestId("availability")).toHaveTextContent("Taken");
});
