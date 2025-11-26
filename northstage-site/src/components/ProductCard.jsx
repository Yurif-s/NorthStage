import productImage from "../assets/tela.png";

export default function ProductCard() {
  const plans = [
    {
      name: "Básico",
      price: "R$ 29/mês",
      desc: "Ideal para barbearias pequenas que estão começando.",
      benefits: [
        "Até 1 barbeiro",
        "Agendamentos ilimitados",
        "Painel simples de controle",
      ],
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
      highlight: true,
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
    },
  ];

  return (
    <section id="produtos" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Um de nossos produtos:
        </h2>

        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-12 flex flex-col md:flex-row items-start gap-14 hover:shadow-md transition">
          
          {/* Imagem */}
          <div className="w-full md:w-1/2">
            <img
              src={productImage}
              alt="Produto BarberTech"
              className="w-full rounded-2xl shadow-sm"
            />
          </div>

          {/* Conteúdo */}
          <div className="w-full md:w-1/2">
            <h3 className="text-3xl font-semibold text-gray-800 mb-4">
              Sistema de Agendamentos para Barbearias
            </h3>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Um sistema moderno, rápido e intuitivo para gestão completa de horários.
              Desenvolvido para aumentar a produtividade, reduzir faltas e melhorar a experiência
              do cliente. Ideal para barbearias que desejam profissionalizar sua rotina.
            </p>

            {/* Benefícios */}
            <ul className="space-y-3 mb-10 text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                Agendamentos inteligentes sem conflito
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                Notificações automáticas e lembretes
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                Painel do barbeiro e gestão de clientes
              </li>
            </ul>

            {/* Planos */}
            <h4 className="text-2xl font-bold text-gray-800 mb-6">
              Planos e Preços
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-6 border shadow-sm transition ${
                    plan.highlight
                      ? "bg-green-50 border-green-400 shadow-md scale-[1.02]"
                      : "bg-gray-50"
                  }`}
                >
                  <h5 className="text-xl font-semibold text-gray-800">{plan.name}</h5>

                  <p className="text-2xl font-bold text-green-700 mt-1">
                    {plan.price}
                  </p>

                  <p className="text-gray-600 mt-2 text-sm">{plan.desc}</p>

                  <ul className="mt-4 space-y-2 text-gray-700 text-sm">
                    {plan.benefits.map((b, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-green-600">✔</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="w-full flex justify-center mt-4">
              {/* Botão final */}
              <button className="px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition">
                <a
                  href="https://www.figma.com/design/xeMwuViANdjGVBil8qQjWz/Main?node-id=0-1&p=f&t=rCN7xvRm3TU2iGYn-0"
                  target="_blank"
                >
                  Ver mais detalhes do projeto
                </a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
