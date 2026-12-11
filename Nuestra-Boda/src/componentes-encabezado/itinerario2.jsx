import React from "react";
import { motion } from "framer-motion";
import {
  Church,
  HeartHandshake,
  UtensilsCrossed,
  Music2,
  Wine,
  Music,
  Sparkles,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY
// ==========================================

const eventos = [
  {
    titulo: "Misa",
    icono: Church,
    hora: "11:00 hrs",
  },
  {
    titulo: "Llegada de los novios",
    icono: HeartHandshake,
    hora: "13:00 hrs",
  },
  {
    titulo: "Comida",
    icono: UtensilsCrossed,
    hora: "14:30 hrs",
  },
  {
    titulo: "Vals",
    icono: Music2,
    hora: "16:30 hrs",
  },
  {
    titulo: "Brindis",
    icono: Wine,
    hora: "17:30 hrs",
  },
  {
    titulo: "Baile",
    icono: Music,
    hora: "19:00 hrs",
  },
];

// ==========================================
// PALETA DE COLORES
// ==========================================

// Azul marino:    #002D64
// Azul intenso:   #006CBE
// Azul brillante: #0F9EE8
// Blanco:         #FFFFFF

// ==========================================
// ANIMACIONES
// ==========================================

const containerFade = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardFade = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },

  show: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// TARJETA REUTILIZABLE
// ==========================================

const TarjetaItinerario = ({ evento }) => {
  const Icono = evento.icono;

  return (
    <motion.div
      variants={cardFade}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{
        y: -4,
        transition: { duration: 0.25 },
      }}
      className="
        relative
        flex
        w-full
        flex-col
        items-center
        justify-center
        overflow-hidden
        rounded-tl-[2.5rem]
        rounded-br-[2.5rem]
        rounded-tr-xl
        rounded-bl-xl
        border
        border-white
        bg-white
        px-5
        py-9
        text-center
        sm:px-8
        sm:py-12
      "
    >
      {/* ======================================
          MARCO DECORATIVO INTERIOR
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-2
          rounded-tl-[2rem]
          rounded-br-[2rem]
          rounded-tr-lg
          rounded-bl-lg
          border
          border-[#006CBE]
        "
      />

      {/* ======================================
          ICONO DEL EVENTO
      ====================================== */}

      <div
        className="
          relative
          z-10
          flex
          h-20
          w-20
          shrink-0
          items-center
          justify-center
          rounded-full
          border
          border-[#006CBE]
          bg-white
          sm:h-24
          sm:w-24
        "
      >
        <Icono
          size={38}
          strokeWidth={1.3}
          className="text-[#002D64]"
        />
      </div>

      {/* ======================================
          NOMBRE DEL EVENTO
      ====================================== */}

      <h3
        className="
          relative
          z-10
          mt-6
          font-playfair
          text-2xl
          font-normal
          leading-tight
          text-[#002D64]
          sm:text-3xl
        "
      >
        {evento.titulo}
      </h3>

      {/* ======================================
          DIVISOR DECORATIVO
      ====================================== */}

      <div
        className="
          relative
          z-10
          my-5
          flex
          items-center
          justify-center
          gap-2
        "
      >
        <span className="h-px w-7 bg-[#006CBE]" />

        <span
          className="
            h-1.5
            w-1.5
            rotate-45
            bg-[#0F9EE8]
          "
        />

        <span className="h-px w-7 bg-[#006CBE]" />
      </div>

      {/* ======================================
          HORARIO DEL EVENTO
      ====================================== */}

      <p
        className="
          relative
          z-10
          font-playfair
          text-xl
          font-medium
          tracking-wide
          text-[#006CBE]
          sm:text-2xl
        "
      >
        {evento.hora}
      </p>

    </motion.div>
  );
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Itinerario2 = () => {
  return (
    <section
      className="
        relative
        flex
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-[#006CBE]
        px-4
        py-20
        sm:px-8
        md:py-28
      "
    >
      {/* ======================================
          DECORACIONES DE FONDO
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-20
          h-80
          w-80
          rounded-full
          border
          border-white/20
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -left-28
          top-32
          h-56
          w-56
          rounded-full
          border
          border-white/20
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-20
          h-80
          w-80
          rounded-full
          border
          border-white/20
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-28
          bottom-32
          h-56
          w-56
          rounded-full
          border
          border-white/20
        "
      />

      {/* ======================================
          CONTENEDOR PRINCIPAL
      ====================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-5xl
        "
      >

        {/* ====================================
            ENCABEZADO
        ==================================== */}

        <motion.div
          variants={containerFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center"
        >

          {/* ORNAMENTO SUPERIOR */}

          <div
            className="
              mb-7
              flex
              items-center
              justify-center
              gap-4
            "
          >
            <span className="h-px w-12 bg-white" />

            <Sparkles
              size={23}
              strokeWidth={1.3}
              className="text-white"
            />

            <span className="h-px w-12 bg-white" />
          </div>

          {/* TEXTO SUPERIOR */}

          <p
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[0.3em]
              text-white
              sm:text-sm
            "
          >
            Nuestro Día
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              mt-5
              font-playfair
              text-5xl
              font-normal
              text-white
              sm:text-6xl
              md:text-7xl
            "
          >
            Itinerario
          </h2>

          {/* DIVISOR */}

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "6rem" }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="
              mx-auto
              mt-7
              h-px
              bg-white
            "
          />

        </motion.div>

        {/* ====================================
            CONTENEDOR DEL ITINERARIO
        ==================================== */}

        <div className="relative mt-16 md:mt-20">

          {/* ==================================
              LÍNEA CENTRAL
          ================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              bottom-0
              left-1/2
              top-0
              w-px
              -translate-x-1/2
              bg-white/70
            "
          />

          {/* ==================================
              EVENTOS EN ORDEN CRONOLÓGICO
          ================================== */}

          <div
            className="
              relative
              flex
              flex-col
              gap-8
              md:gap-0
            "
          >
            {eventos.map((evento, index) => {
              const izquierda = index % 2 === 0;

              return (
                <div
                  key={evento.titulo}
                  className="
                    relative
                    grid
                    grid-cols-1
                    items-center
                    md:grid-cols-2
                    md:gap-16
                  "
                >

                  {/* ==================================
                      PUNTO CENTRAL - COMPUTADORA
                  ================================== */}

                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      z-20
                      hidden
                      h-4
                      w-4
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      border-2
                      border-white
                      bg-[#002D64]
                      md:block
                    "
                  />

                  {/* ==================================
                      TARJETA DEL EVENTO
                  ================================== */}

                  <div
                    className={`
                      relative
                      z-10
                      w-full
                      max-w-[420px]
                      ${
                        izquierda
                          ? "mr-auto ml-0 md:col-start-1 md:ml-auto"
                          : "ml-auto mr-0 md:col-start-2 md:mr-auto"
                      }
                      max-md:w-[88%]
                      md:py-4
                    `}
                  >
                    <TarjetaItinerario evento={evento} />
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* ====================================
            MENSAJE FINAL
        ==================================== */}

        <motion.div
          variants={containerFade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mx-auto
            mt-16
            max-w-lg
            text-center
          "
        >

          <p
            className="
              font-playfair
              text-lg
              italic
              leading-relaxed
              text-white
              sm:text-xl
            "
          >
            Compartamos juntos cada instante de este
            día inolvidable.
          </p>

          {/* ORNAMENTO INFERIOR */}

          <div
            className="
              mt-8
              flex
              items-center
              justify-center
              gap-4
            "
          >
            <span className="h-px w-12 bg-white" />

            <span className="text-xl text-white">
              ✦
            </span>

            <span className="h-px w-12 bg-white" />
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Itinerario2;