import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

//CRIAR UM BLOCO QUE AGRUPA VARIOS TESTE RELACIONADOS

function sum(n1: number, n2: number): number {
  return n1 + n2;
}

function media(n1: number, n2: number): string {
  const resultado = (n1 + n2) / 2;
  if (resultado >= 7) {
    return "Aprovado";
  }
  return "Exame";
}

describe("First test app component", () => {
  it("should adds 1 + 2 equals 3", () => {
    expect(1 + 2).toBe(3);
  });

  it("should adds 5 + 2 to equals 7", () => {
    expect(sum(5, 2)).toBe(7);
  });

  it("should calculate the avarge and return exame", () => {
    expect(media(5, 5)).toBe("Exame");
    expect(media(7, 8)).toBe("Aprovado");
  });
});

describe("App component", () => {
  it("should render app component", () => {
    render(<App />);

    screen.getByText("Alessandro");
  });

  it("should heading h1 have cirrect text", () => {
    render(<App />);

    const hadingElement = screen.getByRole("heading", { level: 1 });
    expect(hadingElement).toHaveTextContent("Alessandro");
    expect(hadingElement).toHaveClass("titulo");
  });

  it("should change message on button click", () => {
    render(<App />);
    const buttonElement = screen.getByText("Alterar mensagem");
    fireEvent.click(buttonElement);
    screen.getByText("Estudando testes com react.js");

    const oldMessage = screen.queryByText("Bem vindo ao projeto!");
    expect(oldMessage).not.toBeInTheDocument();
  });
});

export default {};
