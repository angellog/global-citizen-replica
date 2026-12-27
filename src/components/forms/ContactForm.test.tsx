import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./ContactForm";

const { insertMock, toastMock } = vi.hoisted(() => ({
  insertMock: vi.fn(),
  toastMock: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: vi.fn(() => ({ insert: insertMock })) },
}));

vi.mock("sonner", () => ({ toast: toastMock }));

describe("ContactForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
    await user.type(screen.getByLabelText("Full Name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "I'm interested in the Malta citizenship program.",
    );
  }

  it("submits valid data, shows a success toast, and resets the form", async () => {
    insertMock.mockResolvedValue({ error: null });
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(insertMock).toHaveBeenCalledWith({
        name: "Jane Doe",
        email: "jane@example.com",
        phone: null,
        message: "I'm interested in the Malta citizenship program.",
        program_id: null,
      });
    });
    expect(toastMock.success).toHaveBeenCalledWith(
      "Message Sent!",
      expect.objectContaining({ description: expect.any(String) }),
    );
    await waitFor(() => {
      expect(screen.getByLabelText("Full Name")).toHaveValue("");
    });
  });

  it("passes the programId through when provided", async () => {
    insertMock.mockResolvedValue({ error: null });
    const user = userEvent.setup();
    render(<ContactForm programId="prog-123" />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(insertMock).toHaveBeenCalledWith(
        expect.objectContaining({ program_id: "prog-123" }),
      );
    });
  });

  it("blocks submission and shows field errors for invalid input", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(
      await screen.findByText("Name must be at least 2 characters"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Please enter a valid email address"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Message must be at least 10 characters"),
    ).toBeInTheDocument();
    expect(insertMock).not.toHaveBeenCalled();
  });

  it("shows an error toast and keeps field values when the insert fails", async () => {
    insertMock.mockResolvedValue({ error: new Error("db down") });
    const user = userEvent.setup();
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(toastMock.error).toHaveBeenCalledWith(
        "Error",
        expect.objectContaining({ description: expect.any(String) }),
      );
    });
    expect(screen.getByLabelText("Full Name")).toHaveValue("Jane Doe");
    expect(screen.getByLabelText("Email")).toHaveValue("jane@example.com");
  });
});
