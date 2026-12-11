import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Mail,
  Check,
  X,
  Sparkles,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY
// ==========================================

const CONFIG = {
  novio: "Leonardo",
  novia: "Alinn",

  iniciales: "L & A",
  fecha: "26.12.26",

  // WhatsApp de los novios
  // Código de México + número de teléfono

  whatsapp: "524435715764",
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
// ESTILOS DE LOS CAMPOS
// ==========================================

const inputStyles = `
  w-full
  rounded-xl
  border
  border-[#006CBE]/40
  bg-white
  px-5
  py-4
  text-base
  text-[#002D64]
  placeholder:text-[#002D64]/50
  outline-none
  transition-all
  duration-300
  focus:border-[#006CBE]
  focus:ring-2
  focus:ring-[#006CBE]/20
`;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function ConfirmacionAsistencia() {
  const [nombre, setNombre] = useState("");
  const [asistencia, setAsistencia] = useState("");
  const [invitados, setInvitados] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  // ========================================
  // SELECCIONAR ASISTENCIA
  // ========================================

  const seleccionarAsistencia = (opcion) => {
    setAsistencia(opcion);
    setConfirmacion("");

    if (opcion === "No asistiré") {
      setInvitados("");
    }
  };

  // ========================================
  // ENVIAR CONFIRMACIÓN POR WHATSAPP
  // ========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    // VALIDAR NOMBRE

    if (!nombre.trim()) {
      setConfirmacion(
        "Por favor, escribe tu nombre y apellido."
      );
      return;
    }

    // VALIDAR ASISTENCIA

    if (!asistencia) {
      setConfirmacion(
        "Por favor, selecciona si podrás acompañarnos."
      );
      return;
    }

    // VALIDAR NÚMERO DE ASISTENTES

    if (
      asistencia === "Sí asistiré" &&
      (
        !invitados ||
        !Number.isInteger(Number(invitados)) ||
        Number(invitados) < 1
      )
    ) {
      setConfirmacion(
        "Por favor, indica cuántas personas asistirán."
      );
      return;
    }

    setConfirmacion("");

    // NÚMERO FINAL DE ASISTENTES

    const totalInvitados =
      asistencia === "No asistiré"
        ? "0"
        : invitados;

    // MENSAJE DE WHATSAPP

    const textoWhatsApp = [
      "💍 *CONFIRMACIÓN DE ASISTENCIA*",
      "",
      `🤍 *${CONFIG.novio} & ${CONFIG.novia}*`,
      `📅 *Fecha:* ${CONFIG.fecha}`,
      "",
      `👤 *Nombre:* ${nombre.trim()}`,
      `💌 *Asistencia:* ${asistencia}`,
      `👥 *Número de asistentes:* ${totalInvitados}`,
      "",
      "💬 *Mensaje para los novios:*",
      mensaje.trim() || "Sin mensaje adicional",
    ].join("\n");

    const urlWhatsApp =
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(textoWhatsApp)}`;

    window.open(
      urlWhatsApp,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#006CBE]
        px-4
        pb-20
        pt-2
        sm:px-8
        sm:pb-24
        md:pb-28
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
          top-32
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
          top-44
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
          bottom-24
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
          bottom-36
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
          max-w-2xl
        "
      >

        {/* ====================================
            ENCABEZADO
        ==================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mb-10
            text-center
            sm:mb-14
          "
        >

          {/* ICONO SUPERIOR */}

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

            <Mail
              size={28}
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
              tracking-[0.25em]
              text-white
              sm:text-sm
            "
          >
            Nos encantaría verte
          </p>

          {/* TÍTULO */}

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
            Confirmación
            <br />
            de Asistencia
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

          {/* DESCRIPCIÓN */}

          <p
            className="
              mx-auto
              mt-7
              max-w-md
              font-playfair
              text-base
              leading-relaxed
              text-white
              sm:text-lg
            "
          >
            Nos encantará saber si podremos contar
            con tu presencia.
          </p>

        </motion.div>

        {/* ====================================
            TARJETA DEL FORMULARIO
        ==================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="
            relative
            w-full
            overflow-hidden
            rounded-tl-[3rem]
            rounded-br-[3rem]
            rounded-tr-[1rem]
            rounded-bl-[1rem]
            bg-white
            px-6
            py-12
            sm:rounded-tl-[4rem]
            sm:rounded-br-[4rem]
            sm:px-12
            sm:py-16
          "
        >

          {/* MARCO DECORATIVO INTERIOR */}

          <div
            className="
              pointer-events-none
              absolute
              inset-2
              rounded-tl-[2.6rem]
              rounded-br-[2.6rem]
              rounded-tr-lg
              rounded-bl-lg
              border
              border-[#006CBE]
              sm:rounded-tl-[3.5rem]
              sm:rounded-br-[3.5rem]
            "
          />

          <div className="relative z-10">

            {/* ==================================
                ENCABEZADO DEL FORMULARIO
            ================================== */}

            <div
              className="
                mb-10
                flex
                flex-col
                items-center
                text-center
              "
            >

              <div
                className="
                  flex
                  h-16
                  w-16
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#006CBE]
                "
              >
                <Heart
                  size={30}
                  strokeWidth={1.3}
                  className="text-[#002D64]"
                />
              </div>

              <h3
                className="
                  mt-5
                  font-playfair
                  text-2xl
                  text-[#002D64]
                  sm:text-3xl
                "
              >
                Confirma tu asistencia
              </h3>

              <div
                className="
                  mt-5
                  flex
                  items-center
                  justify-center
                  gap-3
                "
              >
                <span className="h-px w-8 bg-[#006CBE]" />

                <span
                  className="
                    h-1.5
                    w-1.5
                    rotate-45
                    bg-[#0F9EE8]
                  "
                />

                <span className="h-px w-8 bg-[#006CBE]" />
              </div>

            </div>

            {/* ==================================
                FORMULARIO
            ================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-7"
            >

              {/* NOMBRE */}

              <div>
                <label
                  htmlFor="nombre"
                  className="
                    mb-3
                    block
                    text-sm
                    font-medium
                    text-[#002D64]
                  "
                >
                  Nombre y apellido
                </label>

                <input
                  id="nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Escribe tu nombre"
                  value={nombre}
                  onChange={(e) =>
                    setNombre(e.target.value)
                  }
                  required
                  className={inputStyles}
                />
              </div>

              {/* ==================================
                  CONFIRMACIÓN DE ASISTENCIA
              ================================== */}

              <div>

                <p
                  className="
                    mb-3
                    text-sm
                    font-medium
                    text-[#002D64]
                  "
                >
                  ¿Podrás acompañarnos?
                </p>

                <div className="grid grid-cols-2 gap-3">

                  {/* SÍ ASISTIRÉ */}

                  <motion.button
                    type="button"
                    aria-pressed={
                      asistencia === "Sí asistiré"
                    }
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      seleccionarAsistencia("Sí asistiré")
                    }
                    className={`
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      px-2
                      py-5
                      text-sm
                      font-medium
                      transition-all
                      duration-300
                      sm:flex-row
                      sm:text-base

                      ${
                        asistencia === "Sí asistiré"
                          ? "border-[#002D64] bg-[#002D64] text-white"
                          : "border-[#006CBE]/40 bg-white text-[#002D64] hover:border-[#006CBE]"
                      }
                    `}
                  >
                    <Check
                      size={20}
                      strokeWidth={1.8}
                    />

                    Sí asistiré
                  </motion.button>

                  {/* NO ASISTIRÉ */}

                  <motion.button
                    type="button"
                    aria-pressed={
                      asistencia === "No asistiré"
                    }
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      seleccionarAsistencia("No asistiré")
                    }
                    className={`
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      px-2
                      py-5
                      text-sm
                      font-medium
                      transition-all
                      duration-300
                      sm:flex-row
                      sm:text-base

                      ${
                        asistencia === "No asistiré"
                          ? "border-[#002D64] bg-[#002D64] text-white"
                          : "border-[#006CBE]/40 bg-white text-[#002D64] hover:border-[#006CBE]"
                      }
                    `}
                  >
                    <X
                      size={20}
                      strokeWidth={1.8}
                    />

                    No asistiré
                  </motion.button>

                </div>
              </div>

              {/* ==================================
                  NÚMERO DE ASISTENTES
              ================================== */}

              {asistencia === "Sí asistiré" && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >

                  <label
                    htmlFor="invitados"
                    className="
                      mb-3
                      block
                      text-sm
                      font-medium
                      text-[#002D64]
                    "
                  >
                    Número de asistentes
                  </label>

                  <input
                    id="invitados"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    placeholder="¿Cuántas personas asistirán?"
                    value={invitados}
                    onChange={(e) =>
                      setInvitados(e.target.value)
                    }
                    required
                    className={inputStyles}
                  />

                  <p
                    className="
                      mt-2
                      text-xs
                      leading-relaxed
                      text-[#002D64]/70
                    "
                  >
                    Indica el número total de personas
                    que asistirán, incluyéndote.
                  </p>

                </motion.div>
              )}

              {/* ==================================
                  MENSAJE PARA LOS NOVIOS
              ================================== */}

              <div>

                <label
                  htmlFor="mensaje"
                  className="
                    mb-3
                    block
                    text-sm
                    font-medium
                    text-[#002D64]
                  "
                >
                  Mensaje para los novios
                </label>

                <textarea
                  id="mensaje"
                  placeholder="Escribe un mensaje especial..."
                  value={mensaje}
                  onChange={(e) =>
                    setMensaje(e.target.value)
                  }
                  rows="4"
                  className={`
                    ${inputStyles}
                    resize-none
                  `}
                />

              </div>

              {/* ==================================
                  MENSAJE DE VALIDACIÓN
              ================================== */}

              {confirmacion && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  role="alert"
                  className="
                    text-center
                    text-sm
                    font-medium
                    text-[#002D64]
                  "
                >
                  {confirmacion}
                </motion.p>
              )}

              {/* ==================================
                  BOTÓN DE WHATSAPP
              ================================== */}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#002D64]
                  px-5
                  py-4
                  text-sm
                  font-semibold
                  tracking-wide
                  text-white
                  transition-colors
                  duration-300
                  hover:bg-[#006CBE]
                  sm:py-5
                  sm:text-base
                "
              >

                <MessageCircle
                  size={22}
                  strokeWidth={1.6}
                />

                Confirmar por WhatsApp

              </motion.button>

              {/* INFORMACIÓN INFERIOR */}

              <p
                className="
                  mx-auto
                  max-w-sm
                  text-center
                  text-xs
                  leading-relaxed
                  text-[#002D64]/70
                "
              >
                Al confirmar, se abrirá WhatsApp con
                tu mensaje preparado para enviarlo.
              </p>

            </form>

          </div>
        </motion.div>

        {/* ====================================
            MENSAJE FINAL
        ==================================== */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mt-14
            flex
            flex-col
            items-center
            text-center
            sm:mt-20
          "
        >

          <p
            className="
              font-playfair
              text-xl
              italic
              leading-relaxed
              text-white
              sm:text-2xl
            "
          >
            ¡Gracias por ser parte de nuestra historia!
          </p>

          {/* INICIALES */}

          <p
            className="
              mt-8
              text-6xl
              font-normal
              text-white
              sm:text-7xl
            "
            style={{
              fontFamily: "'Pinyon Script', cursive",
            }}
          >
            {CONFIG.iniciales}
          </p>

          {/* FECHA */}

          <p
            className="
              mt-3
              font-playfair
              text-sm
              tracking-[0.3em]
              text-white
              sm:text-base
            "
          >
            {CONFIG.fecha}
          </p>

          {/* ORNAMENTO FINAL */}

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

            <Sparkles
              size={20}
              strokeWidth={1.3}
              className="text-white"
            />

            <span className="h-px w-12 bg-white" />
          </div>

        </motion.div>

      </div>
    </section>
  );
}