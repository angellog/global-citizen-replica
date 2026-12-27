import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Auth from "./Auth";

const { authMocks, toastMock } = vi.hoisted(() => ({
  authMocks: {
    signInWithPassword: vi.fn(),
    signUp: vi.fn(),
    getSession: vi.fn(),
    onAuthStateChange: vi.fn(),
  },
  toastMock: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: authMocks,
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null }),
    })),
  },
}));

vi.mock("sonner", () => ({ toast: toastMock }));

async function renderAuth() {
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/auth"]}>
        <Auth />
      </MemoryRouter>
    </AuthProvider>,
  );
  // AuthProvider starts in a loading state until getSession resolves.
  await waitFor(() => {
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });
}

describe("Auth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authMocks.getSession.mockResolvedValue({ data: { session: null } });
    authMocks.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    });
  });

  it("blocks submission and shows zod field errors for invalid input", async () => {
    const user = userEvent.setup();
    await renderAuth();

    // "a@b" passes the browser's native type="email" check (which would
    // otherwise block the submit event in jsdom) but fails zod's stricter
    // .email() — exactly the gap the app-level validation exists to close.
    await user.type(screen.getByLabelText("Email"), "a@b");
    await user.type(screen.getByLabelText("Password"), "123");
    await user.click(screen.getByRole("button", { name: /log in/i }));

    expect(
      await screen.findByText("Please enter a valid email address"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 6 characters"),
    ).toBeInTheDocument();
    expect(authMocks.signInWithPassword).not.toHaveBeenCalled();
  });

  it("signs in with valid credentials and shows a welcome toast", async () => {
    authMocks.signInWithPassword.mockResolvedValue({ error: null });
    const user = userEvent.setup();
    await renderAuth();

    await user.type(screen.getByLabelText("Email"), "admin@example.com");
    await user.type(screen.getByLabelText("Password"), "supersecret");
    await user.click(screen.getByRole("button", { name: /log in/i }));

    await waitFor(() => {
      expect(authMocks.signInWithPassword).toHaveBeenCalledWith({
        email: "admin@example.com",
        password: "supersecret",
      });
    });
    expect(toastMock.success).toHaveBeenCalledWith("Welcome back!");
  });

  it("surfaces the invalid-credentials toast on a failed login", async () => {
    authMocks.signInWithPassword.mockResolvedValue({
      error: { message: "Invalid login credentials" },
    });
    const user = userEvent.setup();
    await renderAuth();

    await user.type(screen.getByLabelText("Email"), "admin@example.com");
    await user.type(screen.getByLabelText("Password"), "wrongpass");
    await user.click(screen.getByRole("button", { name: /log in/i }));

    await waitFor(() => {
      expect(toastMock.error).toHaveBeenCalledWith(
        "Invalid email or password. Please try again.",
      );
    });
  });

  it("switches to sign-up mode and calls signUp with a redirect", async () => {
    authMocks.signUp.mockResolvedValue({ error: null });
    const user = userEvent.setup();
    await renderAuth();

    await user.click(screen.getByRole("button", { name: /^sign up$/i }));
    expect(screen.getByText("Create an Account")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Email"), "new@example.com");
    await user.type(screen.getByLabelText("Password"), "supersecret");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => {
      expect(authMocks.signUp).toHaveBeenCalledWith({
        email: "new@example.com",
        password: "supersecret",
        options: expect.objectContaining({
          emailRedirectTo: expect.stringContaining("/"),
        }),
      });
    });
    expect(toastMock.success).toHaveBeenCalledWith(
      "Account created successfully! You can now log in.",
    );
  });
});
