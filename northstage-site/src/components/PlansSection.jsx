export default function PlansSection() {
  const plans = [
    {
      name: "Básico",
      price: "R$ 29/mês",
      desc: "Ideal para barbearias pequenas que estão começando.",
      benefits: ["Até 1 barbeiro", "Agendamentos ilimitados", "Painel simples de controle"],
      color: "blue",
    },
    {
      name: "Pro",
      price: "R$ 59/mês",
      desc: "Perfeito para barbearias de porte médio que desejam crescer.",
      benefits: [
        "Até 3 barbeiros",
        "Notificações automáticas",
        "Relatórios semanais",
        "Lembretes por WhatsApp",
      ],
      color: "green",
    },
    {
      name: "Premium",
      price: "R$ 99/mês",
      desc: "Para negócios que precisam do máximo desempenho.",
      benefits: [
        "Barbeiros ilimitados",
        "Relatórios avançados",
        "Suporte prioritário",
        "Painel profissional completo",
      ],
      color: "purple",
    },
  ];

  return (
    <section id="planos" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          Planos e Preços
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`
                rounded-2xl p-8 border shadow-sm transition-all cursor-pointer
                hover:shadow-xl hover:scale-[1.03]

                ${
                  plan.color === "blue"
                    ? "bg-blue-50 border-blue-300 hover:bg-blue-100 hover:border-blue-500"
                    : plan.color === "green"
                    ? "bg-green-50 border-green-400 hover:bg-green-100 hover:border-green-600"
                    : "bg-purple-50 border-purple-300 hover:bg-purple-100 hover:border-purple-500"
                }
              `}
            >
              <h3 className="text-xl font-semibold text-gray-800">{plan.name}</h3>

              <p
                className={`
                  text-3xl font-bold mt-2
                  ${
                    plan.color === "blue"
                      ? "text-blue-700"
                      : plan.color === "green"
                      ? "text-green-700"
                      : "text-purple-700"
                  }
                `}
              >
                {plan.price}
              </p>

              <p className="text-gray-600 mt-2">{plan.desc}</p>

              <ul className="mt-4 space-y-2 text-gray-700">
                {plan.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className={
                        plan.color === "blue"
                          ? "text-blue-600"
                          : plan.color === "green"
                          ? "text-green-600"
                          : "text-purple-600"
                      }
                    >
                      ✔
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
