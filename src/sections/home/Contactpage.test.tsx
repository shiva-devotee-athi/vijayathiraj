import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { toast } from "react-toastify";
import Contactpage from "./Contactpage";

jest.mock("react-i18next", () => require("@/test-utils/i18nMock"));
jest.mock("framer-motion", () => require("@/test-utils/motionMock"));
jest.mock("react-toastify", () => ({ toast: jest.fn() }));
jest.mock("@/components/toast/CustomToast", () => ({
  CustomToast: ({ title }: any) => <div>{title}</div>,
}));
jest.mock("@emailjs/browser", () => ({
  __esModule: true,
  default: { send: jest.fn() },
  EmailJSResponseStatus: class {},
}));

const send = emailjs.send as jest.Mock;

const fillAndSubmit = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Name"), "Sam");
  await user.type(screen.getByLabelText("Email"), "sam@example.com");
  await user.type(screen.getByLabelText("Subject"), "Hello");
  await user.type(screen.getByLabelText("Message"), "A long enough message");

  const button = screen.getByRole("button", { name: "Send Message" });
  await waitFor(() => expect(button).toBeEnabled());
  await user.click(button);
};

const renderedToast = () => {
  const content = (toast as unknown as jest.Mock).mock.calls[0][0];
  return render(content({ toastProps: {} }));
};

describe("Contactpage", () => {
  beforeEach(() => jest.clearAllMocks());

  it("renders contact details with the submit button disabled", () => {
    render(<Contactpage />);

    expect(screen.getByRole("heading", { name: "Contact Me" })).toBeInTheDocument();
    expect(screen.getByTitle("Contact Address Location Map")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send Message" })).toBeDisabled();
  });

  it("shows validation errors", async () => {
    render(<Contactpage />);

    await userEvent.type(screen.getByLabelText("Name"), "a");

    expect(await screen.findByText("Name is required")).toBeInTheDocument();
  });

  it("sends the message, shows success and resets the form", async () => {
    send.mockResolvedValue({ status: 200 });
    render(<Contactpage />);

    await fillAndSubmit();

    await waitFor(() => expect(toast).toHaveBeenCalled());
    expect(send).toHaveBeenCalledWith(
      "Gmail",
      "template_bqqf5zo",
      { name: "Sam", email: "sam@example.com", subject: "Hello", message: "A long enough message" },
      expect.objectContaining({ publicKey: expect.any(String) }),
    );
    expect(screen.getByLabelText("Name")).toHaveValue("");
    renderedToast();
    expect(screen.getByText("Message Sent!")).toBeInTheDocument();
  }, 20000);

  it("shows a failure toast when EmailJS rejects", async () => {
    send.mockRejectedValue(new (EmailJSResponseStatus as any)());
    render(<Contactpage />);

    await fillAndSubmit();

    await waitFor(() => expect(toast).toHaveBeenCalled());
    renderedToast();
    expect(screen.getByText("Failed to Send")).toBeInTheDocument();
  }, 20000);

  it("logs other errors", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {});
    const failure = new Error("offline");
    send.mockRejectedValue(failure);
    render(<Contactpage />);

    await fillAndSubmit();

    await waitFor(() => expect(error).toHaveBeenCalledWith(failure));
    expect(toast).not.toHaveBeenCalled();
    error.mockRestore();
  }, 20000);
});
