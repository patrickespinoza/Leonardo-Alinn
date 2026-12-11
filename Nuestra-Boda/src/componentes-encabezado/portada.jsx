import React, { useEffect, useState } from "react";

// ==========================================
// CONFIGURACIÓN EDITABLE - WEDLY
// ==========================================

const CONFIG = {
  novio: "Leonardo",
  novia: "Alinn",

  fecha: "26.12.26",

  // 26 de diciembre de 2026
  // 11:00 AM - Horario del centro de México
  fechaEvento: "2026-12-26T11:00:00-06:00",

  imagen: "/portada.png",

  // Posición de la fotografía
  posicionMobile: "50% 50%",
  posicionTablet: "50% 50%",
  posicionDesktop: "50% 50%",

  // ========================================
  // INTENSIDAD DE LA SOMBRA INFERIOR
  // ========================================
  // 0 = Sin sombra
  // 1 = Sombra completamente oscura

  sombraMobile: 0.75,
  sombraDesktop: 0.65,
};

// ==========================================
// CALCULAR TIEMPO RESTANTE
// ==========================================

const calcularTiempo = () => {
  const fechaEvento = new Date(CONFIG.fechaEvento).getTime();

  const diferencia = Math.max(
    0,
    fechaEvento - Date.now()
  );

  return {
    dias: Math.floor(
      diferencia / (1000 * 60 * 60 * 24)
    ),

    horas: Math.floor(
      (diferencia / (1000 * 60 * 60)) % 24
    ),

    minutos: Math.floor(
      (diferencia / (1000 * 60)) % 60
    ),

    segundos: Math.floor(
      (diferencia / 1000) % 60
    ),
  };
};

// ==========================================
// FORMATO DEL CONTADOR
// ==========================================

const formatoNumero = (numero) => {
  return String(numero).padStart(2, "0");
};

// ==========================================
// COMPONENTE PORTADA
// ==========================================

export default function Portada() {
  const [tiempo, setTiempo] = useState(calcularTiempo);

  // ========================================
  // ACTUALIZAR CONTADOR
  // ========================================

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempo());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  // ========================================
  // ELEMENTOS DEL CONTADOR
  // ========================================

  const contador = [
    {
      numero: tiempo.dias,
      etiqueta: "Días",
    },
    {
      numero: tiempo.horas,
      etiqueta: "Horas",
    },
    {
      numero: tiempo.minutos,
      etiqueta: "Minutos",
    },
    {
      numero: tiempo.segundos,
      etiqueta: "Segundos",
    },
  ];

  return (
    <section
      className="
        relative
        isolate
        flex
        h-screen
        min-h-[480px]
        w-full
        flex-col
        items-center
        justify-end
        overflow-hidden
        text-white
      "
      style={{
        "--posicion-mobile": CONFIG.posicionMobile,
        "--posicion-tablet": CONFIG.posicionTablet,
        "--posicion-desktop": CONFIG.posicionDesktop,
        "--sombra-mobile": CONFIG.sombraMobile,
        "--sombra-desktop": CONFIG.sombraDesktop,
      }}
    >
      {/* ======================================
          TIPOGRAFÍA Y ESTILOS RESPONSIVOS
      ====================================== */}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap');

        .portada-fotografia {
          object-position: var(--posicion-mobile);
        }

        .portada-nombres {
          font-family: 'Pinyon Script', cursive;

          text-shadow:
            0 1px 3px rgba(0, 0, 0, 0.95),
            0 3px 8px rgba(0, 0, 0, 0.85),
            0 5px 18px rgba(0, 0, 0, 0.65);
        }

        /* SOMBRA GENERAL DE LOS TEXTOS */

        .portada-sombra {
          text-shadow:
            0 1px 3px rgba(0, 0, 0, 1),
            0 2px 6px rgba(0, 0, 0, 0.85),
            0 4px 12px rgba(0, 0, 0, 0.65);
        }

        /* SOMBRA DE LOS NÚMEROS */

        .portada-numero {
          text-shadow:
            0 1px 3px rgba(0, 0, 0, 1),
            0 3px 8px rgba(0, 0, 0, 0.9),
            0 5px 15px rgba(0, 0, 0, 0.6);
        }

        /* SOMBRA INFERIOR PARA CELULAR */

        .portada-sombra-inferior {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 46%;
          pointer-events: none;

          background: linear-gradient(
            to top,
            rgba(0, 0, 0, var(--sombra-mobile)) 0%,
            rgba(0, 0, 0, calc(var(--sombra-mobile) * 0.85)) 25%,
            rgba(0, 0, 0, calc(var(--sombra-mobile) * 0.45)) 60%,
            rgba(0, 0, 0, 0) 100%
          );
        }

        /* TABLET */

        @media (min-width: 640px) {
          .portada-fotografia {
            object-position: var(--posicion-tablet);
          }
        }

        /* COMPUTADORA */

        @media (min-width: 1024px) {
          .portada-fotografia {
            object-position: var(--posicion-desktop);
          }

          .portada-sombra-inferior {
            height: 48%;

            background: linear-gradient(
              to top,
              rgba(0, 0, 0, var(--sombra-desktop)) 0%,
              rgba(0, 0, 0, calc(var(--sombra-desktop) * 0.85)) 25%,
              rgba(0, 0, 0, calc(var(--sombra-desktop) * 0.45)) 60%,
              rgba(0, 0, 0, 0) 100%
            );
          }
        }
      `}</style>

      {/* ======================================
          FOTOGRAFÍA ORIGINAL
          SIN FILTROS DE COLOR
      ====================================== */}

      <img
        src={CONFIG.imagen}
        alt="Leonardo y Alinn"
        fetchPriority="high"
        className="
          portada-fotografia
          absolute
          inset-0
          -z-10
          h-full
          w-full
          object-cover
        "
      />

      {/* ======================================
          SOMBRA INFERIOR DIFUMINADA
      ====================================== */}

      <div
        aria-hidden="true"
        className="portada-sombra-inferior z-0"
      />

      {/* ======================================
          CONTENIDO INFERIOR
      ====================================== */}

      <div
        className="
          portada-sombra
          relative
          z-10
          flex
          w-full
          flex-col
          items-center
          justify-end
          px-3
          pb-5
          text-center
          sm:px-6
          sm:pb-7
          md:pb-8
          lg:pb-9
        "
      >
        {/* ====================================
            NOMBRES DE LOS NOVIOS
        ==================================== */}

        <h1
          className="
            portada-nombres
            whitespace-nowrap
            text-[clamp(2.4rem,11vw,4.5rem)]
            font-normal
            leading-[1.2]
            sm:text-[5rem]
            md:text-[6rem]
            lg:text-[7rem]
            xl:text-[8rem]
          "
        >
          {CONFIG.novio}

          <span
            className="
              mx-1
              inline-block
              text-[0.7em]
              sm:mx-3
            "
          >
            &
          </span>

          {CONFIG.novia}
        </h1>

        {/* ====================================
            FECHA DE LA BODA
        ==================================== */}

        <p
          className="
            mt-1
            font-serif
            text-base
            font-medium
            tracking-[0.3em]
            sm:text-xl
            md:text-2xl
          "
        >
          {CONFIG.fecha}
        </p>

        {/* ====================================
            DIVISOR
        ==================================== */}

        <div
          className="
            my-4
            h-px
            w-20
            bg-white
            shadow-[0_1px_5px_rgba(0,0,0,0.8)]
            sm:my-5
            sm:w-28
          "
        />

        {/* ====================================
            TEXTO DEL CONTADOR
        ==================================== */}

        <p
          className="
            mb-3
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.35em]
            sm:text-xs
          "
        >
          Faltan
        </p>

        {/* ====================================
            CONTADOR REGRESIVO
        ==================================== */}

        <div
          className="
            flex
            w-full
            max-w-[340px]
            items-center
            justify-center
            sm:max-w-[420px]
            md:max-w-[480px]
          "
        >
          {contador.map((item, index) => (
            <React.Fragment key={item.etiqueta}>

              {/* NÚMERO Y ETIQUETA */}

              <div
                className="
                  flex
                  min-w-0
                  flex-1
                  flex-col
                  items-center
                  justify-center
                "
              >
                <span
                  className="
                    portada-numero
                    font-serif
                    text-3xl
                    font-medium
                    leading-none
                    tabular-nums
                    sm:text-4xl
                    md:text-5xl
                  "
                >
                  {formatoNumero(item.numero)}
                </span>

                <span
                  className="
                    mt-2
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.1em]
                    sm:text-[10px]
                    md:text-xs
                  "
                >
                  {item.etiqueta}
                </span>
              </div>

              {/* SEPARADOR */}

              {index !== contador.length - 1 && (
                <div
                  className="
                    h-8
                    w-px
                    shrink-0
                    bg-white
                    shadow-[0_1px_5px_rgba(0,0,0,0.8)]
                    sm:h-10
                    md:h-12
                  "
                />
              )}

            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}