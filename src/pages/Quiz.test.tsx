import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Quiz from "./Quiz";

const { insertMock, toastMock } = vi.hoisted(() => ({
  insertMock: vi.fn(),
  toastMock: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: vi.fn(() => ({ insert: insertMock })) },
}));

vi.mock("sonner", () => ({ toast: toastMock }));

function renderQuiz() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/quiz"]}>
        <Quiz />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

/** Answer the five questions in order, choosing the given goal first. */
async function answerAllQuestions(
  user: ReturnType<typeof userEvent.setup>,
  goalLabel: string,
) {
  await user.click(screen.getByRole("button", { name: new RegExp(goalLabel, "i") }));
  await user.click(screen.getByRole("button", { name: /\$100,000 - \$250,000/i }));
  await user.click(screen.getByRole("button", { name: /as soon as possible/i }));
  await user.click(screen.getByRole("button", { name: /just myself/i }));
  await user.click(screen.getByRole("button", { name: /caribbean/i }));
}

describe("Quiz", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("starts on question 1 of 5 with the first question visible", () => {
    renderQuiz();
    expect(screen.getByText("Question 1 of 5")).toBeInTheDocument();
    expect(screen.getByText("What is your primary goal?")).toBeInTheDocument();
  });

  it("advances to the next question when an option is selected", async () => {
    const user = userEvent.setup();
    renderQuiz();

    await user.click(screen.getByRole("button", { name: /travel freedom/i }));

    expect(screen.getByText("Question 2 of 5")).toBeInTheDocument();
    expect(screen.getByText("What is your investment budget?")).toBeInTheDocument();
  });

  it("goes back to the previous question via the Back button", async () => {
    const user = userEvent.setup();
    renderQuiz();

    await user.click(screen.getByRole("button", { name: /travel freedom/i }));
    await user.click(screen.getByRole("button", { name: /^back$/i }));

    expect(screen.getByText("Question 1 of 5")).toBeInTheDocument();
    expect(screen.getByText("What is your primary goal?")).toBeInTheDocument();
  });

  it("reaches the email step after the last question", async () => {
    const user = userEvent.setup();
    renderQuiz();

    await answerAllQuestions(user, "travel freedom");

    expect(
      screen.getByText("Almost there! Get your personalized results."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email (optional)")).toBeInTheDocument();
  });

  it("saves the response and shows goal-matched recommendations", async () => {
    insertMock.mockResolvedValue({ error: null });
    const user = userEvent.setup();
    renderQuiz();

    await answerAllQuestions(user, "travel freedom");
    await user.type(screen.getByLabelText("Email (optional)"), "jane@example.com");
    await user.click(screen.getByRole("button", { name: /get my results/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Your Personalized Recommendations"),
      ).toBeInTheDocument();
    });
    // The travel_freedom recommendation set, per the quiz's own definition.
    expect(screen.getByText("Malta Citizenship")).toBeInTheDocument();
    expect(screen.getByText("Turkey Citizenship")).toBeInTheDocument();
    expect(screen.getByText("Caribbean Citizenship")).toBeInTheDocument();

    expect(insertMock).toHaveBeenCalledWith({
      answers: {
        goal: "travel_freedom",
        budget: "100k_250k",
        timeline: "asap",
        family: "self",
        preference: "caribbean",
      },
      email: "jane@example.com",
    });
  });

  it("shows an error toast and stays on the email step when saving fails", async () => {
    insertMock.mockResolvedValue({ error: new Error("db down") });
    const user = userEvent.setup();
    renderQuiz();

    await answerAllQuestions(user, "plan b");
    await user.click(screen.getByRole("button", { name: /get my results/i }));

    await waitFor(() => {
      expect(toastMock.error).toHaveBeenCalledWith(
        "Failed to save your results. Please try again.",
      );
    });
    expect(
      screen.getByText("Almost there! Get your personalized results."),
    ).toBeInTheDocument();
  });
});
