
import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
  act,
} from "@testing-library/react";

import Chatbot from "./Chatbot";
import axios from "axios";

// Mock Axios
jest.mock("axios", () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

// Mock Lottie animation
jest.mock("lottie-react", () => ({
  __esModule: true,
  default: ({
    onClick,
    className,
  }: {
    onClick?: () => void;
    className?: string;
  }) => (
    <div
      data-testid="lottie-animation"
      className={className}
      onClick={onClick}
    >
      Lottie Animation
    </div>
  ),
}));

// Mock React Icons
jest.mock("react-icons/io5", () => ({
  IoCloseSharp: ({
    onClick,
  }: {
    onClick?: () => void;
  }) => (
    <button
      aria-label="Close chatbot"
      onClick={onClick}
    >
      Close
    </button>
  ),

  IoSend: () => <span data-testid="send-icon">Send</span>,
}));

jest.mock("react-icons/lu", () => ({
  LuPaperclip: () => (
    <span data-testid="paperclip-icon">Attachment</span>
  ),
}));

// Mock translation
jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock form resolver while keeping React Hook Form functional
jest.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => async (values: Record<string, unknown>) => ({
    values,
    errors: {},
  }),
}));

// Mock child components
jest.mock("@/components/chatbot/ui/UserMessage", () => ({
  __esModule: true,
  default: ({ userMessage }: any) => (
    <div data-testid="user-message">
      {userMessage.user.message}
    </div>
  ),
}));

jest.mock("@/components/chatbot/ui/BotMessage", () => ({
  __esModule: true,
  default: ({ botMessages }: any) => (
    <div data-testid="bot-message">
      {botMessages.bot.message}
    </div>
  ),
}));

describe("Chatbot Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    document.body.style.overflow = "auto";
  });

  afterEach(() => {
    cleanup();
    jest.useRealTimers();
    localStorage.clear();
    document.body.style.overflow = "auto";
  });

  it("should render chatbot animation", () => {
    render(<Chatbot />);

    expect(
      screen.getByTestId("lottie-animation")
    ).toBeInTheDocument();
  });

  it("should initially hide chatbot window", () => {
    render(<Chatbot />);

    expect(
      screen.queryByRole("heading", {
        name: "Chatbot",
      })
    ).not.toBeInTheDocument();
  });

  it("should open chatbot when animation is clicked", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByRole("heading", {
        name: "Chatbot",
      })
    ).toBeInTheDocument();
  });

  it("should close chatbot when close button is clicked", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByRole("heading", {
        name: "Chatbot",
      })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Close chatbot",
      })
    );

    expect(
      screen.queryByRole("heading", {
        name: "Chatbot",
      })
    ).not.toBeInTheDocument();
  });

  it("should display chatbot heading", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByRole("heading", {
        name: "Chatbot",
      })
    ).toBeInTheDocument();
  });

  it("should display translated chatbot description", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByText("Assist My Personal Details")
    ).toBeInTheDocument();
  });

  it("should display welcome animation when there are no messages", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getAllByTestId("lottie-animation")
    ).toHaveLength(2);
  });

  it("should display Say Hi button when there are no messages", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByRole("button", {
        name: /Say Hi/i,
      })
    ).toBeInTheDocument();
  });

  it("should display message input field", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByPlaceholderText(
        "Type your message here"
      )
    ).toBeInTheDocument();
  });

  it("should display attachment icon", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByTestId("paperclip-icon")
    ).toBeInTheDocument();
  });

  it("should display send icon", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByTestId("send-icon")
    ).toBeInTheDocument();
  });

  it("should display chatbot footer text", () => {
    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByText("Ask Freely to")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Obito Bot")
    ).toBeInTheDocument();
  });

  it("should load previously saved messages from localStorage", async () => {
    const savedMessages = [
      {
        user: {
          message: "Hello Bot",
          createdAt: "2026-01-01T10:00:00.000Z",
          status: "delivered",
        },
        bot: {
          message: "Hello User",
          createdAt: "2026-01-01T10:00:01.000Z",
          status: "delivered",
        },
      },
    ];

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(savedMessages)
    );

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      await screen.findByText("Hello Bot")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Hello User")
    ).toBeInTheDocument();
  });

  it("should display user messages", () => {
    const savedMessages = [
      {
        user: {
          message: "Test user message",
          createdAt: "2026-01-01T10:00:00.000Z",
          status: "delivered",
        },
        bot: {
          message: "",
          createdAt: "",
          status: "",
        },
      },
    ];

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(savedMessages)
    );

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByTestId("user-message")
    ).toHaveTextContent("Test user message");
  });

  it("should display bot messages", () => {
    const savedMessages = [
      {
        user: {
          message: "Hi",
          createdAt: "2026-01-01T10:00:00.000Z",
          status: "delivered",
        },
        bot: {
          message: "Welcome!",
          createdAt: "2026-01-01T10:00:01.000Z",
          status: "delivered",
        },
      },
    ];

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(savedMessages)
    );

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByTestId("bot-message")
    ).toHaveTextContent("Welcome!");
  });

  it("should hide bot message when bot response is empty", () => {
    const savedMessages = [
      {
        user: {
          message: "Hello",
          createdAt: "2026-01-01T10:00:00.000Z",
          status: "delivered",
        },
        bot: {
          message: "",
          createdAt: "",
          status: "",
        },
      },
    ];

    localStorage.setItem(
      "chatMessages",
      JSON.stringify(savedMessages)
    );

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    expect(
      screen.getByTestId("user-message")
    ).toBeInTheDocument();

    expect(
      screen.queryByTestId("bot-message")
    ).not.toBeInTheDocument();
  });

  it("should call chatbot API when submitting a message", async () => {
    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Hello from bot",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    fireEvent.change(input, {
      target: {
        value: "Hello Bot",
      },
    });

    const form = input.closest("form");

    expect(form).not.toBeNull();

    await act(async () => {
      fireEvent.submit(form!);
    });

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining("chat/"),
        {
          message: "Hello Bot",
        }
      );
    });
  });

  it("should save user message in localStorage after submission", async () => {
    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Hello from bot",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    fireEvent.change(input, {
      target: {
        value: "Testing message",
      },
    });

    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });

    await waitFor(() => {
      const savedMessages = JSON.parse(
        localStorage.getItem("chatMessages") || "[]"
      );

      expect(savedMessages).toHaveLength(1);

      expect(savedMessages[0].user.message).toBe(
        "Testing message"
      );

      expect(savedMessages[0].user.status).toBe(
        "delivered"
      );
    });
  });

  it("should display bot response after successful API request", async () => {
    jest.useFakeTimers();

    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Bot response received",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    fireEvent.change(input, {
      target: {
        value: "Hello",
      },
    });

    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });

    expect(
      screen.getByTestId("bot-message")
    ).toHaveTextContent("Bot response received");
  });

  it("should save bot response in localStorage", async () => {
    jest.useFakeTimers();

    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Saved bot response",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    fireEvent.change(input, {
      target: {
        value: "Hello",
      },
    });

    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });

    await act(async () => {
      jest.advanceTimersByTime(1000);
    });

    const savedMessages = JSON.parse(
      localStorage.getItem("chatMessages") || "[]"
    );

    expect(savedMessages).toHaveLength(1);

    expect(savedMessages[0].bot.message).toBe(
      "Saved bot response"
    );

    expect(savedMessages[0].bot.status).toBe(
      "delivered"
    );
  });

  it("should call API with custom hello message when Say Hi is clicked", async () => {
    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Hello there!",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /Say Hi/i,
      })
    );

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining("chat/"),
        {
          message: "hello",
        }
      );
    });
  });

  it("should handle API errors without crashing", async () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    (axios.post as jest.Mock).mockRejectedValue(
      new Error("API Error")
    );

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    );

    fireEvent.change(input, {
      target: {
        value: "Hello",
      },
    });

    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    expect(
      screen.getByRole("heading", {
        name: "Chatbot",
      })
    ).toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });

  it("should show the bot reply after Say Hi", async () => {
    jest.useFakeTimers();
    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: { data: { bot: { message: "Hi visitor" } } },
    });
    render(<Chatbot />);
    fireEvent.click(screen.getByTestId("lottie-animation"));

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Say Hi/i }));
    });
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(screen.getByTestId("user-message")).toHaveTextContent("hello");
    expect(screen.getByTestId("bot-message")).toHaveTextContent("Hi visitor");
    expect(JSON.parse(localStorage.getItem("chatMessages")!)).toHaveLength(1);
  });

  it("should log an error when Say Hi fails", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});
    const failure = new Error("API Error");
    (axios.post as jest.Mock).mockRejectedValue(failure);
    render(<Chatbot />);
    fireEvent.click(screen.getByTestId("lottie-animation"));

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Say Hi/i }));
    });

    expect(error).toHaveBeenCalledWith(failure);
    expect(screen.getByRole("button", { name: /Say Hi/i })).toBeInTheDocument();
    error.mockRestore();
  });

  it("should restore body scrolling when chatbot closes", () => {
    document.body.style.overflow = "hidden";

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Close chatbot",
      })
    );

    expect(document.body.style.overflow).toBe("auto");
  });

  it("should reset form after successful API response", async () => {
    (axios.post as jest.Mock).mockResolvedValue({
      status: 200,
      data: {
        data: {
          bot: {
            message: "Response",
          },
        },
      },
    });

    render(<Chatbot />);

    fireEvent.click(
      screen.getByTestId("lottie-animation")
    );

    const input = screen.getByPlaceholderText(
      "Type your message here"
    ) as HTMLInputElement;

    fireEvent.change(input, {
      target: {
        value: "Test message",
      },
    });

    expect(input.value).toBe("Test message");

    await act(async () => {
      fireEvent.submit(input.closest("form")!);
    });

    await waitFor(() => {
      expect(input.value).toBe("");
    });
  });
});
