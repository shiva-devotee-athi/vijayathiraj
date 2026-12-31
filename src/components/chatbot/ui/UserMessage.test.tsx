
import React from "react";
import { render, screen } from "@testing-library/react";

import UserMessage from "./UserMessage";
import { IBotmessage } from "../Chatbot";
import { format } from "date-fns";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => `translated-${key}`,
  }),
}));

jest.mock("react-icons/ci", () => ({
  CiUser: () => (
    <svg data-testid="user-icon" />
  ),
}));

describe("UserMessage Component", () => {
  const userMessage: IBotmessage = {
    user: {
      message: "Hello Bot",
      createdAt: new Date().toISOString(),
      status: "delivered",
    },
    bot: {
      message: "Hello User",
      createdAt: new Date().toISOString(),
      status: "delivered",
    },
  };

  it("should render user message component", () => {
    render(<UserMessage userMessage={userMessage} />);

    expect(
      screen.getByText("translated-Hello Bot")
    ).toBeInTheDocument();
  });

  it("should display Visitor name", () => {
    render(<UserMessage userMessage={userMessage} />);

    expect(
      screen.getByText("translated-Visitor")
    ).toBeInTheDocument();
  });

  it("should display translated user message", () => {
    render(<UserMessage userMessage={userMessage} />);

    expect(
      screen.getByText("translated-Hello Bot")
    ).toBeInTheDocument();
  });

  it("should display translated user status", () => {
    render(<UserMessage userMessage={userMessage} />);

    expect(
      screen.getByText("translated-delivered")
    ).toBeInTheDocument();
  });

  it("should render user icon", () => {
    render(<UserMessage userMessage={userMessage} />);

    expect(
      screen.getByTestId("user-icon")
    ).toBeInTheDocument();
  });

  it("should display today's message time", () => {
    const todayMessage: IBotmessage = {
      ...userMessage,
      user: {
        ...userMessage.user,
        createdAt: new Date().toISOString(),
      },
    };

    render(<UserMessage userMessage={todayMessage} />);

    const expectedTime = format(
      new Date(todayMessage.user.createdAt),
      "HH:mm bbb"
    );

    expect(
      screen.getByText(expectedTime)
    ).toBeInTheDocument();
  });

  it("should display Yesterday for yesterday's message", () => {
    const yesterday = new Date();

    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayMessage: IBotmessage = {
      ...userMessage,
      user: {
        ...userMessage.user,
        createdAt: yesterday.toISOString(),
      },
    };

    render(<UserMessage userMessage={yesterdayMessage} />);

    expect(
      screen.getByText("Yesterday")
    ).toBeInTheDocument();
  });

  it("should display formatted date for older messages", () => {
    const oldDate = new Date();

    oldDate.setDate(oldDate.getDate() - 5);

    const oldMessage: IBotmessage = {
      ...userMessage,
      user: {
        ...userMessage.user,
        createdAt: oldDate.toISOString(),
      },
    };

    render(<UserMessage userMessage={oldMessage} />);

    const expectedDate = format(oldDate, "dd MMM");

    expect(
      screen.getByText(expectedDate)
    ).toBeInTheDocument();
  });

  it("should translate user status correctly", () => {
    const message: IBotmessage = {
      ...userMessage,
      user: {
        ...userMessage.user,
        status: "sent",
      },
    };

    render(<UserMessage userMessage={message} />);

    expect(
      screen.getByText("translated-sent")
    ).toBeInTheDocument();
  });

  it("should display user message correctly when message contains special characters", () => {
    const message: IBotmessage = {
      ...userMessage,
      user: {
        ...userMessage.user,
        message: "Hello! How are you? 😊",
      },
    };

    render(<UserMessage userMessage={message} />);

    expect(
      screen.getByText("translated-Hello! How are you? 😊")
    ).toBeInTheDocument();
  });
});
