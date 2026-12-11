import React from "react";
import { motion } from "framer-motion";

// ==========================================
// CONFIGURACIÓN EDITABLE - WEDLY
// ==========================================

const CONFIG = {
  imagen: "/dresscode.png",
};

// ==========================================
// ANIMACIONES
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// COMPONENTE VESTIMENTA
// ==========================================

const Vestimenta = () => {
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
        py-8
        sm:px-6
        sm:py-12
        md:py-16
      "
    >
      {/* ======================================
          IMAGEN DEL CÓDIGO DE VESTIMENTA
      ====================================== */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="
          relative
          mx-auto
          w-full
          max-w-[500px]
          sm:max-w-[550px]
          md:max-w-[600px]
          lg:max-w-[650px]
        "
      >
        <img
          src={CONFIG.imagen}
          alt="Código de vestimenta: Libre, evitar color blanco"
          loading="lazy"
          decoding="async"
          className="
            block
            h-auto
            w-full
            object-contain
            object-center
          "
        />
      </motion.div>
    </section>
  );
};

export default Vestimenta;