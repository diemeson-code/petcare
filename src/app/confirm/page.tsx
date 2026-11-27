
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Home,
  LayoutDashboard,
  PawPrint,
  Phone,
  UserRound,
} from "lucide-react";

import { getLastAppointment } from "../../lib/storage";
import type { Appointment } from "../../lib/storage";
import { services } from "../../data/services";
import styles from "../../styles/confirm.module.css";

function formatDate(date: string): string {
  if (!date) return "Data não informada";

  const [year, month, day] = date.split("-").map(Number);

  if (!year || !month || !day) return date;

  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function getPetTypeLabel(petType: string): string {
  const types: Record<string, string> = {
    dog: "Cachorro",
    cat: "Gato",
    other: "Outro animal",
  };

  return types[petType] ?? petType;
}

export default function ConfirmPage() {
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAppointment(getLastAppointment());
      setLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const serviceName =
    services.find((service) => service.id === appointment?.service)?.name ??
    appointment?.service ??
    "Serviço não informado";

  if (!loaded) {
    return (
      <main className={styles.page}>
        <div className={styles.loading} role="status">
          Carregando os dados do agendamento...
        </div>
      </main>
    );
  }

  if (!appointment) {
    return (
      <main className={styles.page}>
        <section className={styles.card}>
          <div className={styles.iconWrapper}>
            <PawPrint size={34} />
          </div>

          <h1>Nenhum agendamento encontrado</h1>

          <p>
            Não encontramos um agendamento recente. Volte à página inicial
            para solicitar um atendimento para seu pet.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.primaryButton}>
              <Home size={18} />
              Ir para a página inicial
            </Link>

            <Link href="/dashboard" className={styles.secondaryButton}>
              <LayoutDashboard size={18} />
              Acessar painel
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.successIcon}>
          <CheckCircle2 size={48} strokeWidth={1.8} />
        </div>

        <span className={styles.eyebrow}>PETCARE · AGENDAMENTO</span>

        <h1>Solicitação realizada!</h1>

        <p className={styles.description}>
          O agendamento de <strong>{appointment.petName}</strong> foi registrado
          com sucesso. Sua solicitação está aguardando confirmação.
        </p>

        <div className={styles.status}>
          <span className={styles.statusDot} />
          Aguardando confirmação
        </div>

        <div className={styles.details}>
          <h2>Resumo do agendamento</h2>

          <div className={styles.detailRow}>
            <UserRound size={19} />
            <div>
              <span>Nome do tutor</span>
              <strong>{appointment.tutorName}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <PawPrint size={19} />
            <div>
              <span>Nome do pet</span>
              <strong>
                {appointment.petName} · {getPetTypeLabel(appointment.petType)}
              </strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <CheckCircle2 size={19} />
            <div>
              <span>Serviço solicitado</span>
              <strong>{serviceName}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <CalendarDays size={19} />
            <div>
              <span>Data</span>
              <strong>{formatDate(appointment.date)}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <Clock size={19} />
            <div>
              <span>Horário</span>
              <strong>{appointment.time}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <Phone size={19} />
            <div>
              <span>Telefone</span>
              <strong>{appointment.phone}</strong>
            </div>
          </div>

          {appointment.notes && (
            <div className={styles.notes}>
              <span>Observações</span>
              <p>{appointment.notes}</p>
            </div>
          )}
        </div>

        <div className={styles.notice}>
          <Clock size={19} />
          <p>
            Seu pedido ainda não está confirmado. A equipe responsável deverá
            confirmar o atendimento.
          </p>
        </div>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryButton}>
            <Home size={18} />
            Página inicial
          </Link>

          <Link href="/dashboard" className={styles.secondaryButton}>
            <LayoutDashboard size={18} />
            Ver agendamentos
          </Link>
        </div>
      </section>
    </main>
  );
}
