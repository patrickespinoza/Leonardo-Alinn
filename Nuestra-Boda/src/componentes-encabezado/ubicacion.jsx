import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Church,
  Wine,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY
// ==========================================

// FECHA DE LA CELEBRACIÓN

const fechaCelebracion = {
  dia: "Sábado",
  fecha: "26",
  mesAnio: "Diciembre 2026",
};

// CEREMONIA

const ceremonia = {
  titulo: "Ceremonia",
  hora: "11:00 hrs",

  lugar: "",
  direccion: "",

  ubicacion: "https://maps.app.goo.gl/3pYc68TZKJ8nYazV7",

  icono: Church,
};

// RECEPCIÓN

const recepcion = {
  titulo: "Recepción",
  hora: "13:00 hrs",

  lugar: "",
  direccion: "",

  ubicacion: "https://maps.app.goo.gl/EQjMe4gb7Hx1sLXX9",

  icono: Wine,
};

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

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// TARJETA REUTILIZABLE DEL EVENTO
// ==========================================

const TarjetaEvento = ({
  titulo,
  hora,
  lugar,
  direccion,
  ubicacion,
  icono: Icono,
}) => {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="
        relative
        flex
        h-full
        w-full
        max-w-xl
        flex-col
        overflow-hidden
        rounded-tl-[4rem]
        rounded-br-[4rem]
        rounded-tr-[1rem]
        rounded-bl-[1rem]
        border
        border-[#006CBE]
        bg-white
        px-7
        py-14
        sm:px-12
        sm:py-16
      "
    >
      {/* ======================================
          MARCO DECORATIVO INTERIOR
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-3
          rounded-tl-[3.4rem]
          rounded-br-[3.4rem]
          rounded-tr-[0.7rem]
          rounded-bl-[0.7rem]
          border
          border-[#006CBE]
        "
      />

      <div
        className="
          relative
          z-10
          flex
          h-full
          flex-1
          flex-col
          items-center
          text-center
        "
      >

        {/* ====================================
            ICONO PRINCIPAL
        ==================================== */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            mb-7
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
          "
        >
          <Icono
            size={36}
            strokeWidth={1.2}
            className="text-[#002D64]"
          />
        </motion.div>

        {/* ====================================
            TÍTULO
        ==================================== */}

        <h2
          className="
            font-playfair
            text-3xl
            font-normal
            tracking-wide
            text-[#002D64]
            sm:text-4xl
          "
        >
          {titulo}
        </h2>

        {/* ====================================
            DIVISOR DECORATIVO
        ==================================== */}

        <div className="mb-9 mt-6 flex items-center gap-3">

          <div className="h-px w-12 bg-[#006CBE]" />

          <div
            className="
              h-2
              w-2
              rotate-45
              border
              border-[#0F9EE8]
            "
          />

          <div className="h-px w-12 bg-[#006CBE]" />

        </div>

        {/* ====================================
            HORA DEL EVENTO
        ==================================== */}

        <div className="flex flex-col items-center">

          <Clock3
            size={25}
            strokeWidth={1.4}
            className="mb-4 text-[#006CBE]"
          />

          <p
            className="
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#006CBE]
              sm:text-xs
            "
          >
            Hora del evento
          </p>

          <p
            className="
              mt-4
              font-playfair
              text-3xl
              text-[#002D64]
              sm:text-4xl
            "
          >
            {hora}
          </p>

        </div>

        {/* ====================================
            SEPARADOR
        ==================================== */}

        <div className="my-9 h-px w-16 bg-[#006CBE]" />

        {/* ====================================
            UBICACIÓN DEL EVENTO
        ==================================== */}

        <div className="flex flex-1 flex-col items-center">

          <MapPin
            size={26}
            strokeWidth={1.4}
            className="mb-4 text-[#006CBE]"
          />

          <p
            className="
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#006CBE]
              sm:text-xs
            "
          >
            Ubicación
          </p>

          {/* NOMBRE DEL LUGAR */}

          {lugar && (
            <h3
              className="
                mt-4
                font-playfair
                text-2xl
                text-[#002D64]
                sm:text-3xl
              "
            >
              {lugar}
            </h3>
          )}

          {/* DIRECCIÓN */}

          {direccion && (
            <p
              className="
                mt-4
                max-w-sm
                text-sm
                leading-relaxed
                text-[#002D64]
                sm:text-base
              "
            >
              {direccion}
            </p>
          )}

          {/* TEXTO CUANDO NO HAY DIRECCIÓN */}

          {!lugar && !direccion && (
            <p
              className="
                mt-4
                max-w-xs
                font-playfair
                text-base
                leading-relaxed
                text-[#002D64]
                sm:text-lg
              "
            >
              Consulta cómo llegar a nuestra{" "}
              {titulo.toLowerCase()}.
            </p>
          )}

        </div>

        {/* ====================================
            BOTÓN GOOGLE MAPS
        ==================================== */}

        <motion.a
          href={ubicacion}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="
            group
            mt-9
            inline-flex
            w-full
            max-w-xs
            items-center
            justify-center
            gap-3
            rounded-full
            bg-[#002D64]
            px-6
            py-4
            text-sm
            font-medium
            tracking-wide
            text-white
            transition-colors
            duration-300
            hover:bg-[#006CBE]
          "
        >
          <MapPin
            size={19}
            strokeWidth={1.6}
          />

          Ver ubicación

          <ArrowUpRight
            size={17}
            className="
              transition-transform
              duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
          />

        </motion.a>

        {/* ====================================
            ORNAMENTO INFERIOR
        ==================================== */}

        <div className="mt-10 flex items-center justify-center gap-4">

          <span className="h-px w-10 bg-[#006CBE]" />

          <span className="text-lg text-[#0F9EE8]">
            ✦
          </span>

          <span className="h-px w-10 bg-[#006CBE]" />

        </div>

      </div>
    </motion.article>
  );
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Celebracion = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#002D64]
        px-5
        py-20
        sm:px-8
        sm:py-28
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
          border-[#006CBE]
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
          border-[#006CBE]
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
          border-[#006CBE]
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
          border-[#006CBE]
        "
      />

      {/* ======================================
          CONTENEDOR PRINCIPAL
      ====================================== */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ====================================
            ENCABEZADO
        ==================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          {/* ORNAMENTO SUPERIOR */}

          <div className="mb-7 flex items-center justify-center gap-4">

            <span className="h-px w-12 bg-white" />

            <CalendarDays
              size={23}
              strokeWidth={1.3}
              className="text-white"
            />

            <span className="h-px w-12 bg-white" />

          </div>

          {/* TEXTO SUPERIOR */}

          <p
            className="
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.3em]
              text-white
              sm:text-sm
            "
          >
            Nuestra celebración
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              mt-6
              font-playfair
              text-4xl
              font-normal
              leading-tight
              text-white
              sm:text-5xl
              md:text-6xl
            "
          >
            Un día inolvidable
          </h2>

          {/* ==================================
              FECHA DE LA BODA
          ================================== */}

          <div className="mt-12 flex flex-col items-center">

            {/* DÍA DE LA SEMANA */}

            <p
              className="
                text-sm
                font-medium
                uppercase
                tracking-[0.35em]
                text-white
                sm:text-base
              "
            >
              {fechaCelebracion.dia}
            </p>

            {/* NÚMERO DEL DÍA */}

            <motion.h3
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="
                mt-4
                font-playfair
                text-[7rem]
                font-normal
                leading-none
                text-white
                sm:text-[9rem]
                md:text-[10rem]
              "
            >
              {fechaCelebracion.fecha}
            </motion.h3>

            {/* MES Y AÑO */}

            <p
              className="
                mt-5
                font-playfair
                text-xl
                tracking-[0.15em]
                text-white
                sm:text-2xl
                md:text-3xl
              "
            >
              {fechaCelebracion.mesAnio}
            </p>

            {/* DIVISOR */}

            <div className="mt-7 h-px w-20 bg-[#0F9EE8]" />

          </div>
        </motion.div>

        {/* ====================================
            TARJETAS CEREMONIA Y RECEPCIÓN
        ==================================== */}

        <div
          className="
            mx-auto
            grid
            w-full
            max-w-5xl
            grid-cols-1
            items-stretch
            justify-items-center
            gap-8
            lg:grid-cols-2
            lg:gap-10
          "
        >

          {/* CEREMONIA */}

          <TarjetaEvento {...ceremonia} />

          {/* RECEPCIÓN */}

          <TarjetaEvento {...recepcion} />

        </div>

        {/* ====================================
            MENSAJE FINAL
        ==================================== */}

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
            mx-auto
            mt-14
            max-w-lg
            text-center
            font-playfair
            text-lg
            italic
            leading-relaxed
            text-white
            sm:text-xl
          "
        >
          Cada momento será más especial con tu presencia.
        </motion.p>

        {/* ====================================
            ORNAMENTO FINAL
        ==================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
            mt-8
            flex
            items-center
            justify-center
            gap-4
          "
        >
          <span className="h-px w-12 bg-white" />

          <span className="text-lg text-[#0F9EE8]">
            ✦
          </span>

          <span className="h-px w-12 bg-white" />

        </motion.div>

      </div>
    </section>
  );
};

export default Celebracion;