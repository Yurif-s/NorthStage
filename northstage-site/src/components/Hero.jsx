import { useEffect, useState } from "react";

export default function Hero() {
  const titleText = "Tecnologia para impulsionar o seu negócio.";
  const subtitleText = "Sistemas modernos para empresas que querem crescer.";

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTitle(titleText.slice(0, index));
      index++;
      if (index > titleText.length) clearInterval(interval);
    }, 55);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let index = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        setSubtitle(subtitleText.slice(0, index));
        index++;
        if (index > subtitleText.length) clearInterval(interval);
      }, 45);
      return () => clearInterval(interval);
    }, 1200);

    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(blink);
  }, []);

  function scrollToPlans() {
    const section = document.getElementById("planos");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="px-8 py-24 text-center max-w-3xl mx-auto">

      {/* TÍTULO */}
      <h1
        className="
          text-5xl font-extrabold mb-6 leading-tight
          transition-transform duration-300 inline-block
        "
        style={{
          transform: title.length === titleText.length ? "scale(1)" : "scale(1.05)",
        }}
      >
        <span
          className="
            bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500
            bg-clip-text text-transparent
            animate-[gradientMove_4s_ease_infinite]
          "
          style={{ backgroundSize: "300% 300%" }}
        >
          {title}
        </span>

        <span
          aria-hidden
          className="ml-1"
          style={{
            width: 3,
            height: "1.2em",
            display: "inline-block",
            backgroundColor: "#111827",
            opacity: cursor ? 1 : 0,
            transition: "opacity 120ms linear",
          }}
        ></span>
      </h1>

      {/* SUBTÍTULO */}
      <p className="text-xl mt-4 text-gray-700 min-h-[2rem]">
        {subtitle}
      </p>

      {/* BOTÃO MODERNO */}
      <div className="mt-10">
        <button
          onClick={scrollToPlans}
          className="
            px-8 py-4 rounded-2xl font-semibold
            bg-gradient-to-r from-purple-600 to-blue-600
            text-white shadow-lg
            hover:shadow-xl hover:scale-105
            transition-all duration-300
          "
        >
          Ver Planos e Preços
        </button>
      </div>

      {/* TEXTO NORMAL */}
      <p className="text-lg text-gray-600 mt-14 leading-relaxed">
        A NorthStage desenvolve sistemas modernos pensados para transformar a rotina de empresas de diferentes segmentos, como barbearias, clínicas, estúdios e pequenos negócios em geral. <br />
        Nossos produtos unem organização, praticidade e eficiência para que cada cliente cresça com segurança e autonomia. <br />
        Acreditamos em tecnologia simples, rápida e acessível.
      </p>

      {/* Animação do gradiente sem global.css */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </section>
  );
}
