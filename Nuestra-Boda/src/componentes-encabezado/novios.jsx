import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

// ==========================================
// CONFIGURACIÓN EDITABLE - WEDLY
// ==========================================

const CONFIG = {
  novio: "Leonardo",
  novia: "Alinn",

  padresNovio: {
    padre: "Leonel Vargas Navarrete",
    madre: "Esther Barajas Juárez",
  },

  padresNovia: {
    padre: "Raymundo Martínez Mondragon",
    madre: "Irma Tena Palmerin",
  },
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

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// COMPONENTE DE PADRES
// ==========================================

const TarjetaPadres = ({ titulo, padre, madre, delay }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
        delay: delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true }}
      className="
        relative
        flex
        h-full
        flex-col
        items-center
        justify-center
        overflow-hidden
        rounded-tl-[2.5rem]
        rounded-br-[2.5rem]
        rounded-tr-lg
        rounded-bl-lg
        bg-[#002D64]
        px-5
        py-10
        text-center
        text-white
        sm:px-7
        sm:py-12
      "
    >
      {/* MARCO INTERIOR */}

      <div
        className="
          pointer-events-none
          absolute
          inset-2
          rounded-tl-[2rem]
          rounded-br-[2rem]
          rounded-tr-md
          rounded-bl-md
          border
          border-[#006CBE]
        "
      />

      {/* ICONO */}

      <Heart
        size={29}
        strokeWidth={1.2}
        className="mb-5 text-white"
      />

      {/* TÍTULO */}

      <h2
        className="
          text-[11px]
          font-medium
          uppercase
          tracking-[0.2em]
          text-white
          sm:text-xs
        "
      >
        {titulo}
      </h2>

      {/* DIVISOR */}

      <div
        className="
          my-6
          h-px
          w-12
          bg-[#0F9EE8]
        "
      />

      {/* NOMBRE DEL PADRE */}

      <p
        className="
          font-playfair
          text-xl
          font-normal
          leading-relaxed
          text-white
          sm:text-2xl
        "
      >
        {padre}
      </p>

      {/* SEPARADOR */}

      <span
        className="
          my-3
          font-[DancingScript]
          text-3xl
          text-white
        "
      >
        &
      </span>

      {/* NOMBRE DE LA MADRE */}

      <p
        className="
          font-playfair
          text-xl
          font-normal
          leading-relaxed
          text-white
          sm:text-2xl
        "
      >
        {madre}
      </p>
    </motion.div>
  );
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Novios = () => {
  return (
    <section
      className="
        relative
        flex
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-white
        px-4
        py-16
        sm:px-8
        md:py-24
      "
    >
      {/* ======================================
          CONTENEDOR PRINCIPAL
      ====================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
          amount: 0.1,
        }}
        className="
          relative
          w-full
          max-w-4xl
          overflow-hidden
          rounded-tl-[4rem]
          rounded-br-[4rem]
          rounded-tr-[1rem]
          rounded-bl-[1rem]
          border
          border-[#006CBE]
          bg-white
          px-6
          py-14
          text-center
          sm:px-12
          sm:py-16
          md:px-16
          md:py-20
        "
      >
        {/* ====================================
            MARCO DECORATIVO
        ==================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-2
            rounded-tl-[3.5rem]
            rounded-br-[3.5rem]
            rounded-tr-[0.7rem]
            rounded-bl-[0.7rem]
            border
            border-[#006CBE]/40
          "
        />

        <div className="relative z-10">

          {/* ==================================
              ORNAMENTO SUPERIOR
          ================================== */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mb-8
              flex
              items-center
              justify-center
              gap-4
            "
          >
            <span className="h-px w-12 bg-[#006CBE]" />

            <Sparkles
              size={21}
              strokeWidth={1.2}
              className="text-[#006CBE]"
            />

            <span className="h-px w-12 bg-[#006CBE]" />
          </motion.div>

          {/* ==================================
              TEXTO SUPERIOR
          ================================== */}

          <motion.p
            initial={{
              opacity: 0,
              letterSpacing: "0.4em",
            }}
            whileInView={{
              opacity: 1,
              letterSpacing: "0.25em",
            }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="
              text-xs
              font-semibold
              uppercase
              text-[#006CBE]
              sm:text-sm
            "
          >
            Nuestra Boda
          </motion.p>

          {/* ==================================
              NOMBRE DEL NOVIO
          ================================== */}

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mt-9
              font-playfair
              text-5xl
              font-normal
              leading-tight
              text-[#002D64]
              sm:text-6xl
              md:text-7xl
            "
          >
            {CONFIG.novio}
          </motion.h2>

          {/* ==================================
              AMPERSAND
          ================================== */}

          <motion.p
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="
              my-5
              font-[DancingScript]
              text-4xl
              font-normal
              text-[#006CBE]
              sm:text-5xl
              md:text-6xl
            "
          >
            &
          </motion.p>

          {/* ==================================
              NOMBRE DE LA NOVIA
          ================================== */}

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              font-playfair
              text-5xl
              font-normal
              leading-tight
              text-[#002D64]
              sm:text-6xl
              md:text-7xl
            "
          >
            {CONFIG.novia}
          </motion.h2>

          {/* ==================================
              DIVISOR CENTRAL
          ================================== */}

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "6rem" }}
            transition={{
              duration: 1,
              delay: 0.3,
            }}
            viewport={{ once: true }}
            className="
              mx-auto
              mt-9
              h-px
              bg-[#006CBE]
            "
          />

          {/* ==================================
              TEXTO DE BENDICIÓN
          ================================== */}

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mx-auto
              mt-9
              max-w-lg
              font-[DancingScript]
              text-3xl
              leading-relaxed
              text-[#002D64]
              sm:text-4xl
            "
          >
            Con la bendición de nuestros padres
          </motion.p>

          {/* ==================================
              TARJETAS DE LOS PADRES
          ================================== */}

          <div
            className="
              mt-10
              grid
              grid-cols-1
              gap-5
              md:mt-14
              md:grid-cols-2
              md:gap-8
            "
          >
            {/* PADRES DEL NOVIO */}

            <TarjetaPadres
              titulo="Padres del Novio"
              padre={CONFIG.padresNovio.padre}
              madre={CONFIG.padresNovio.madre}
              delay={0.1}
            />

            {/* PADRES DE LA NOVIA */}

            <TarjetaPadres
              titulo="Padres de la Novia"
              padre={CONFIG.padresNovia.padre}
              madre={CONFIG.padresNovia.madre}
              delay={0.25}
            />
          </div>

          {/* ==================================
              ORNAMENTO INFERIOR
          ================================== */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="
              mt-10
              flex
              items-center
              justify-center
              gap-4
              md:mt-12
            "
          >
            <span className="h-px w-12 bg-[#006CBE]" />

            <span className="text-lg text-[#0F9EE8]">
              ✦
            </span>

            <span className="h-px w-12 bg-[#006CBE]" />
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Novios;