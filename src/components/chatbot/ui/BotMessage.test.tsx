
import React from "react";
import { render, screen } from "@testing-library/react";
import BotMessage from "./BotMessage";
import { IBotmessage } from "../Chatbot";
import { format, isToday, isYesterday } from "date-fns";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => `translated-${key}`,
  }),
}));

jest.mock("react-icons/ri", () => ({
  RiRobot2Line: () => (
    <svg data-testid="robot-icon" />
  ),
}));

describe("BotMessage Component", () => {
  const botMessage: IBotmessage = {
    user: {
      message: "Hello",
      createdAt: "2026-01-01T10:00:00.000Z",
      status: "delivered",
    },
    bot: {
      message: "Hello! How can I help you?",
      createdAt: new Date().toISOString(),
      status: "delivered",
    },
  };

  it("should render bot message component", () => {
    render(<BotMessage botMessages={botMessage} />);

    expect(
      screen.getByText("translated-Hello! How can I help you?")
    ).toBeInTheDocument();
  });

  it("should display bot name", () => {
    render(<BotMessage botMessages={botMessage} />);

    expect(screen.getByText("Obito")).toBeInTheDocument();
  });

  it("should display translated bot message", () => {
    render(<BotMessage botMessages={botMessage} />);

    expect(
      screen.getByText(
        "translated-Hello! How can I help you?"
      )
    ).toBeInTheDocument();
  });

  it("should display translated message status", () => {
    render(<BotMessage botMessages={botMessage} />);

    expect(
      screen.getByText("translated-delivered")
    ).toBeInTheDocument();
  });

  it("should render robot icon", () => {
    render(<BotMessage botMessages={botMessage} />);

    expect(
      screen.getByTestId("robot-icon")
    ).toBeInTheDocument();
  });

  it("should display today's message time in HH:mm format", () => {
    const todayMessage: IBotmessage = {
      ...botMessage,
      bot: {
        ...botMessage.bot,
        createdAt: new Date().toISOString(),
      },
    };

    render(<BotMessage botMessages={todayMessage} />);

    const expectedTime = format(
      new Date(todayMessage.bot.createdAt),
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
      ...botMessage,
      bot: {
        ...botMessage.bot,
        createdAt: yesterday.toISOString(),
      },
    };

    render(<BotMessage botMessages={yesterdayMessage} />);

    expect(
      screen.getByText("Yesterday")
    ).toBeInTheDocument();
  });

  it("should display formatted date for older messages", () => {
    const oldDate = new Date();

    oldDate.setDate(oldDate.getDate() - 5);

    const oldMessage: IBotmessage = {
      ...botMessage,
      bot: {
        ...botMessage.bot,
        createdAt: oldDate.toISOString(),
      },
    };

    render(<BotMessage botMessages={oldMessage} />);

    const expectedDate = format(oldDate, "dd MMM");

    expect(
      screen.getByText(expectedDate)
    ).toBeInTheDocument();
  });

  it("should translate bot status", () => {
    const message: IBotmessage = {
      ...botMessage,
      bot: {
        ...botMessage.bot,
        status: "sent",
      },
    };

    render(<BotMessage botMessages={message} />);

    expect(
      screen.getByText("translated-sent")
    ).toBeInTheDocument();
  });

  it("should display multiline bot messages", () => {
    const message: IBotmessage = {
      ...botMessage,
      bot: {
        ...botMessage.bot,
        message: "Hello\nHow are you?",
      },
    };

    render(<BotMessage botMessages={message} />);

    expect(
      screen.getByText("translated-Hello How are you?")
    ).toBeInTheDocument();
  });
});
