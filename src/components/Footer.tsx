
import Link from "next/link";
import { PawPrint, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "64px",
        padding: "32px 24px",
        backgroundColor: "#20312d",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <Link
          href="/"
          aria-label="PetCare - Página inicial"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "20px",
            fontWeight: 800,
          }}
        >
          <PawPrint size={26} />
          <span>PetCare</span>
        </Link>

        <p
          style={{
            color: "#d7e4dc",
            fontSize: "14px",
          }}
        >
          Cuidando de quem faz parte da sua família.
        </p>

        <p
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "#d7e4dc",
            fontSize: "13px",
          }}
        >
          © 2026 PetCare. Feito com
          <Heart size={15} fill="#f4a261" color="#f4a261" />
          para os pets.
        </p>
      </div>
    </footer>
  );
}

