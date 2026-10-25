
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="agendamento"
      style={{
        padding: "64px 24px",
        backgroundColor: "#176b5b",
        color: "#ffffff",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            marginBottom: "16px",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.2,
          }}
        >
          O cuidado que seu pet merece começa aqui.
        </h2>

        <p
          style={{
            marginBottom: "28px",
            color: "#e1f4ec",
            fontSize: "17px",
          }}
        >
          Organize os cuidados com seu melhor amigo de forma simples,
          prática e segura.
        </p>

        <Link
          href="#formulario-agendamento"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            padding: "14px 22px",
            borderRadius: "10px",
            backgroundColor: "#ffffff",
            color: "#176b5b",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Agendar atendimento
          <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  );
}
