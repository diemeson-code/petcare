"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Clock, PawPrint, UserRound } from "lucide-react";

import { services } from "../data/services";
import { useAppointments } from "../hooks/useAppointments";
import type { Appointment } from "../lib/storage";
import styles from "../styles/form.module.css";

export default function AppointmentForm() {
  const router = useRouter();
  const { createAppointment } = useAppointments();

  const [tutorName, setTutorName] = useState("");
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState("dog");
  const [service, setService] = useState("banho");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [today, setToday] = useState("");

  // Formata automaticamente o telefone
  function formatPhone(value: string) {
    const numbers = value.replace(/\D/g, "").slice(0, 11);

    if (numbers.length <= 2) {
      return numbers;
    }

    if (numbers.length <= 7) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    }

    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
  }

  useEffect(() => {
    const updateToday = () => {
      const currentDate = new Date();

      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, "0");
      const day = String(currentDate.getDate()).padStart(2, "0");

      setToday(`${year}-${month}-${day}`);
    };

    const timer = window.setTimeout(updateToday, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (isSubmitting) return;

    if (
      !tutorName.trim() ||
      !petName.trim() ||
      !service ||
      !date ||
      !time ||
      !phone.trim()
    ) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }

    const phoneNumbers = phone.replace(/\D/g, "");

    if (phoneNumbers.length !== 10 && phoneNumbers.length !== 11) {
      setError("Informe um telefone válido com DDD.");
      return;
    }

    const selectedDate = new Date(`${date}T${time}:00`);
    const now = new Date();

    if (Number.isNaN(selectedDate.getTime()) || selectedDate <= now) {
      setError("Escolha uma data e um horário futuros.");
      return;
    }

    const appointment: Appointment = {
      id: crypto.randomUUID(),
      tutorName: tutorName.trim(),
      petName: petName.trim(),
      petType,
      service,
      date,
      time,
      phone: phone.trim(),
      notes: notes.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setIsSubmitting(true);

    try {
      createAppointment(appointment);
      router.push("/confirm");
    } catch {
      setError("Não foi possível salvar o agendamento. Tente novamente.");

      setIsSubmitting(false);
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            <PawPrint size={17} />
            AGENDAMENTO
          </span>

          <h2>Agende um cuidado especial</h2>

          <p>
            Informe os dados do tutor e do pet para solicitar um atendimento.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="tutorName">
                <UserRound size={16} />
                Nome do tutor *
              </label>

              <input
                id="tutorName"
                name="tutorName"
                type="text"
                autoComplete="name"
                value={tutorName}
                onChange={(event) => setTutorName(event.target.value)}
                placeholder="Seu nome completo"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="petName">Nome do pet *</label>

              <input
                id="petName"
                name="petName"
                type="text"
                value={petName}
                onChange={(event) => setPetName(event.target.value)}
                placeholder="Nome do seu animal"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="petType">Tipo de animal *</label>

              <select
                id="petType"
                name="petType"
                value={petType}
                onChange={(event) => setPetType(event.target.value)}
                required
              >
                <option value="dog">Cachorro</option>
                <option value="cat">Gato</option>
                <option value="other">Outro</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Telefone *</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(formatPhone(event.target.value))}
                placeholder="(41) 99999-9999"
                maxLength={15}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="service">Serviço desejado *</label>

              <select
                id="service"
                name="service"
                value={service}
                onChange={(event) => setService(event.target.value)}
                required
              >
                {services.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="date">
                <CalendarDays size={16} />
                Data *
              </label>

              <input
                id="date"
                name="date"
                type="date"
                min={today || undefined}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="time">
                <Clock size={16} />
                Horário *
              </label>

              <select
                id="time"
                name="time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                required
              >
                <option value="">Selecione um horário</option>

                {[
                  "09:00",
                  "10:00",
                  "11:00",
                  "13:00",
                  "14:00",
                  "15:00",
                  "16:00",
                  "17:00",
                ].map((hour) => (
                  <option key={hour} value={hour}>
                    {hour}
                  </option>
                ))}
              </select>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="notes">Observações (opcional)</label>

              <textarea
                id="notes"
                name="notes"
                rows={4}
                maxLength={500}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Conte algo importante sobre seu pet..."
              />
            </div>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            className={styles.submitButton}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Salvando..." : "Solicitar agendamento"}
          </button>

          <p className={styles.helper}>
            * Campos obrigatórios. O pedido será cadastrado como aguardando
            confirmação.
          </p>
        </form>
      </div>
    </section>
  );
}
