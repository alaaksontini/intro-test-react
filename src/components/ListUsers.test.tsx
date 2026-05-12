import { http, HttpResponse } from "msw";
import { screen, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { ListUsers } from "./ListUsers";
import { server } from "../mock/server";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/utils/RenderWithProviders";
import App from "../App";

test("ListUsers", async () => {
  renderWithProviders(<ListUsers />);

  const user = await screen.findByText("Hello@gmail.com");
  expect(user).toBeInTheDocument();
});

test("Failed fetch", async () => {
  server.use(
    http.get("http://example.com/api/users", () => {
      return new HttpResponse(null, { status: 500 });
    }),
  );

  renderWithProviders(<ListUsers />);

  const error = await screen.findByText("Failed to fetch users");
  expect(error).toBeInTheDocument();
});

test("Create user", async () => {
  const user = userEvent.setup();
  renderWithProviders(<ListUsers />);
  await user.click(screen.getByRole("button", { name: /add user/i }));
  await user.type(screen.getByPlaceholderText(/email/i), "newuser@gmail.com");
  await user.type(screen.getByPlaceholderText(/username/i), "newuser");
  await user.click(screen.getByRole("button", { name: /add user/i }));

  const newUser = await screen.findByText("newuser@gmail.com");
  expect(newUser).toBeInTheDocument();
});

test("Delete user", async () => {
  const user = userEvent.setup();
  renderWithProviders(<ListUsers />);

  await screen.findAllByText("Hello@gmail.com");
  const deleteButtons = screen.getAllByRole("button", { name: /delete/i });
  await user.click(deleteButtons[0]);

  await waitFor(() => {
    expect(screen.queryByText("Hello@gmail.com")).not.toBeInTheDocument();
  });
});

test("Navigation entre page", async () => {
  const user = userEvent.setup();
  renderWithProviders(<App />, { route: "/users" });

  await screen.findByText("Liste des utilisateurs");

  await user.click(screen.getByRole("link", { name: "Nouvel utilisateur" }));

  const title = await screen.findByRole("heading", {
    name: "Créer un utilisateur",
  });
  expect(title).toBeInTheDocument();
});
