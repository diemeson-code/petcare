
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  PawPrint,
  Phone,
  Search,
  Trash2,
  X,
  XCircle,
} from "lucide-react";

import {
  useAppointments,
  type Appointment,
  type AppointmentStatus,
} from "../../hooks/useAppointments";
import { services } from "../../data/services";
import styles from "../../styles/dashboard.module.css";

type FilterStatus = "all" | AppointmentStatus;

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

function getStatusLabel(status: AppointmentStatus): string {
  const labels: Record<AppointmentStatus, string> = {
    pending: "Pendente",
    confirmed: "Confirmado",
    cancelled: "Cancelado",
    completed: "Concluído",
  };

  return labels[status];
}

export default function DashboardPage() {
  const {
    appointments,
    changeStatus,
    deleteAppointment,
    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    cancelledAppointments,
    completedAppointments,
  } = useAppointments();

  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");

  const filteredAppointments = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");

    return [...appointments]
      .filter((appointment) => {
        const matchesStatus =
          filter === "all" || appointment.status === filter;

        const serviceName =
          services.find((service) => service.id === appointment.service)?.name ??
          appointment.service;

        const searchableText = [
          appointment.tutorName,
          appointment.petName,
          appointment.phone,
          serviceName,
        ]
          .join(" ")
          .toLocaleLowerCase("pt-BR");

        return matchesStatus && searchableText.includes(normalizedSearch);
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}:00`).getTime();
        const dateB = new Date(`${b.date}T${b.time}:00`).getTime();

        return dateA - dateB;
      });
  }, [appointments, filter, search]);

  function handleStatusChange(
    appointment: Appointment,
    status: AppointmentStatus
  ) {
    changeStatus(appointment.id, status);
    setFeedback(
      `Agendamento de ${appointment.petName}: ${getStatusLabel(status).toLowerCase()}.`
    );
  }

  function handleDelete(appointment: Appointment) {
    const confirmed = window.confirm(
      `Deseja realmente excluir o agendamento de ${appointment.petName}? Essa ação não pode ser desfeita.`
    );

    if (!confirmed) return;

    deleteAppointment(appointment.id);
    setFeedback(`Agendamento de ${appointment.petName} excluído.`);
  }

  const stats = [
    {
      label: "Total de agendamentos",
      value: totalAppointments,
      icon: CalendarDays,
      type: "total",
    },
    {
      label: "Pendentes",
      value: pendingAppointments,
      icon: Clock,
      type: "pending",
    },
    {
      label: "Confirmados",
      value: confirmedAppointments,
      icon: CheckCircle2,
      type: "confirmed",
    },
    {
      label: "Cancelados",
      value: cancelledAppointments,
      icon: XCircle,
      type: "cancelled",
    },
  ] as const;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div>
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={17} />
              Voltar para o site
            </Link>

            <div className={styles.titleRow}>
              <div className={styles.titleIcon}>
                <LayoutDashboard size={25} />
              </div>

              <div>
                <p className={styles.eyebrow}>GESTÃO PETCARE</p>
                <h1>Painel de agendamentos</h1>
                <p className={styles.subtitle}>
                  Acompanhe e gerencie os atendimentos dos seus clientes.
                </p>
              </div>
            </div>
          </div>

          <Link href="/" className={styles.newAppointmentButton}>
            <PawPrint size={18} />
            Novo agendamento
          </Link>
        </header>

        <section className={styles.statsGrid} aria-label="Estatísticas">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.type}
                className={`${styles.statCard} ${styles[stat.type]}`}
              >
                <div className={styles.statTop}>
                  <span>{stat.label}</span>
                  <span className={styles.statIcon}>
                    <Icon size={21} />
                  </span>
                </div>

                <strong className={styles.statValue}>{stat.value}</strong>

                <span className={styles.statCaption}>
                  {stat.type === "total"
                    ? "Registrados no sistema"
                    : stat.type === "pending"
                      ? "Aguardando confirmação"
                      : stat.type === "confirmed"
                        ? "Prontos para atendimento"
                        : "Não serão realizados"}
                </span>
              </article>
            );
          })}
        </section>

        <section className={styles.secondaryStats}>
          <div>
            <CheckCircle2 size={19} />
            <span>Atendimentos concluídos</span>
            <strong>{completedAppointments}</strong>
          </div>

          <div>
            <PawPrint size={19} />
            <span>Pets cadastrados em agendamentos</span>
            <strong>{totalAppointments}</strong>
          </div>
        </section>

        <section className={styles.appointmentsSection}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Agendamentos</h2>
              <p>
                {filteredAppointments.length}{" "}
                {filteredAppointments.length === 1
                  ? "agendamento encontrado"
                  : "agendamentos encontrados"}
              </p>
            </div>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.searchBox}>
              <Search size={19} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por tutor, pet, serviço ou telefone..."
                aria-label="Buscar agendamentos"
              />
            </div>

            <div className={styles.filterBox}>
              <label htmlFor="statusFilter">Status:</label>

              <select
                id="statusFilter"
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value as FilterStatus)
                }
              >
                <option value="all">Todos</option>
                <option value="pending">Pendentes</option>
                <option value="confirmed">Confirmados</option>
                <option value="cancelled">Cancelados</option>
                <option value="completed">Concluídos</option>
              </select>
            </div>
          </div>

          {feedback && (
            <div className={styles.feedback} role="status">
              <CheckCircle2 size={18} />
              <span>{feedback}</span>

              <button
                type="button"
                onClick={() => setFeedback("")}
                aria-label="Fechar mensagem"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {filteredAppointments.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <PawPrint size={32} />
              </div>

              <h3>
                {appointments.length === 0
                  ? "Nenhum agendamento ainda"
                  : "Nenhum resultado encontrado"}
              </h3>

              <p>
                {appointments.length === 0
                  ? "Os novos agendamentos aparecerão aqui assim que forem solicitados."
                  : "Tente alterar a pesquisa ou selecionar outro status."}
              </p>

              {appointments.length === 0 && (
                <Link href="/" className={styles.emptyButton}>
                  Fazer um agendamento
                </Link>
              )}
            </div>
          ) : (
            <div className={styles.appointmentsList}>
              {filteredAppointments.map((appointment) => {
                const serviceName =
                  services.find(
                    (service) => service.id === appointment.service
                  )?.name ?? appointment.service;

                return (
                  <article
                    key={appointment.id}
                    className={styles.appointmentCard}
                  >
                    <div className={styles.appointmentMain}>
                      <div className={styles.petAvatar}>
                        <PawPrint size={24} />
                      </div>

                      <div className={styles.appointmentInfo}>
                        <div className={styles.petTitleRow}>
                          <h3>{appointment.petName}</h3>

                          <span
                            className={`${styles.statusBadge} ${styles[appointment.status]}`}
                          >
                            <span className={styles.statusDot} />
                            {getStatusLabel(appointment.status)}
                          </span>
                        </div>

                        <p className={styles.tutorName}>
                          Tutor: {appointment.tutorName}
                        </p>

                        <div className={styles.detailsGrid}>
                          <span>
                            <PawPrint size={15} />
                            {getPetTypeLabel(appointment.petType)}
                          </span>

                          <span>
                            <CalendarDays size={15} />
                            {formatDate(appointment.date)}
                          </span>

                          <span>
                            <Clock size={15} />
                            {appointment.time}
                          </span>

                          <span>
                            <CheckCircle2 size={15} />
                            {serviceName}
                          </span>

                          <span>
                            <Phone size={15} />
                            {appointment.phone}
                          </span>
                        </div>

                        {appointment.notes && (
                          <p className={styles.appointmentNotes}>
                            <strong>Observações:</strong> {appointment.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className={styles.cardActions}>
                      {appointment.status === "pending" && (
                        <>
                          <button
                            type="button"
                            className={styles.confirmButton}
                            onClick={() =>
                              handleStatusChange(appointment, "confirmed")
                            }
                          >
                            <Check size={16} />
                            Confirmar
                          </button>

                          <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={() =>
                              handleStatusChange(appointment, "cancelled")
                            }
                          >
                            <X size={16} />
                            Cancelar
                          </button>
                        </>
                      )}

                      {appointment.status === "confirmed" && (
                        <>
                          <button
                            type="button"
                            className={styles.completeButton}
                            onClick={() =>
                              handleStatusChange(appointment, "completed")
                            }
                          >
                            <CheckCircle2 size={16} />
                            Concluir
                          </button>

                          <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={() =>
                              handleStatusChange(appointment, "cancelled")
                            }
                          >
                            <X size={16} />
                            Cancelar
                          </button>
                        </>
                      )}

                      {(appointment.status === "cancelled" ||
                        appointment.status === "completed") && (
                        <button
                          type="button"
                          className={styles.reopenButton}
                          onClick={() =>
                            handleStatusChange(appointment, "pending")
                          }
                        >
                          Voltar para pendente
                        </button>
                      )}

                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => handleDelete(appointment)}
                        aria-label={`Excluir agendamento de ${appointment.petName}`}
                        title="Excluir agendamento"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <footer className={styles.dashboardFooter}>
          <PawPrint size={17} />
          <span>PetCare · Cuidando de quem faz parte da sua família.</span>
        </footer>
      </div>
    </main>
  );
}
