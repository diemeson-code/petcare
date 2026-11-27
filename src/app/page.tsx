
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Heart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";


import AppointmentForm from "../components/AppointmentForm";
import { services } from "../data/services";
import styles from "./page.module.css";

const benefits = [
  {
    icon: <Heart size={24} />,
    title: "Carinho de verdade",
    description: "Cuidado individual e atenção especial para cada pet.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Segurança e confiança",
    description: "Um ambiente preparado para o bem-estar do seu melhor amigo.",
  },
  {
    icon: <Clock size={24} />,
    title: "Agendamento fácil",
    description: "Escolha o serviço, a data e o horário em poucos passos.",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      

      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <Sparkles size={16} />
              CUIDADO QUE VEM DO CORAÇÃO
            </span>

            <h1>
              Cuidado completo para o seu{" "}
              <span>melhor amigo.</span>
            </h1>

            <p className={styles.heroDescription}>
              Seu pet merece todo carinho do mundo. Na PetCare,
              oferecemos cuidado, conforto e atenção em cada atendimento.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="#formulario-agendamento"
                className={styles.primaryButton}
              >
                Agendar atendimento
                <ArrowRight size={18} />
              </Link>

              <Link href="#servicos" className={styles.secondaryButton}>
                Conhecer serviços
              </Link>
            </div>

            <div className={styles.heroHighlights}>
              <div>
                <span className={styles.highlightIcon}>
                  <Heart size={17} />
                </span>
                <span>
                  <strong>Amor em cada detalhe</strong>
                  <small>Seu pet em boas mãos</small>
                </span>
              </div>

              <div>
                <span className={styles.highlightIcon}>
                  <CalendarCheck size={17} />
                </span>
                <span>
                  <strong>Agendamento simples</strong>
                  <small>Organize a visita do seu pet</small>
                </span>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageFrame}>
              <Image
                src="/images/petcare-hero.png"
                alt="Cachorro e gato recebendo carinho e cuidado"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.heroImage}
              />

              <div className={styles.imageBadge}>
                <span className={styles.badgeIcon}>
                  <Heart size={20} fill="currentColor" />
                </span>
                <span>
                  <strong>Amor e cuidado</strong>
                  <small>Em todos os momentos</small>
                </span>
              </div>
            </div>

            <div className={styles.decorativeCircle} />
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className={styles.benefitsContainer}>
          {benefits.map((benefit) => (
            <article className={styles.benefitCard} key={benefit.title}>
              <div className={styles.benefitIcon}>{benefit.icon}</div>

              <div>
                <h2>{benefit.title}</h2>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.servicesSection} id="servicos">
        <div className={styles.sectionHeading}>
          <span className={styles.sectionEyebrow}>NOSSOS SERVIÇOS</span>
          <h2>Tudo para o bem-estar do seu pet</h2>
          <p>
            Conheça nossos cuidados e escolha o serviço ideal para
            seu companheiro.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.id}>
              <div className={styles.serviceIcon}>
                <Heart size={24} />
              </div>

              <h3>{service.name}</h3>
              <p>{service.description}</p>

              <div className={styles.serviceDuration}>
                <Clock size={15} />
                {service.duration} minutos
              </div>

              <Link
                href={`/#formulario-agendamento`}
                className={styles.serviceLink}
              >
                Agendar serviço
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.appointmentSection}
        id="formulario-agendamento"
      >
        <div className={styles.appointmentIntro}>
          <span className={styles.sectionEyebrow}>VAMOS AGENDAR?</span>
          <h2>Um cuidado especial começa aqui.</h2>
          <p>
            Preencha os dados e escolha o melhor horário para solicitar
            o atendimento do seu pet.
          </p>
        </div>

        <AppointmentForm />
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <Link href="/" className={styles.footerLogo}>
            <Heart size={21} />
            PetCare
          </Link>

          <p>Feito com carinho para quem ama os animais. 🐾</p>

          <span>PetCare © 2026</span>
        </div>
      </footer>
    </main>
  );
}

