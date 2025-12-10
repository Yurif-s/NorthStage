import productImage from "../assets/tela.png";
import figmaIcon from "../assets/figma.png";

export default function ProductCard() {
  return (
    <section id="produtos" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* TÍTULO */}
        <div 
          className="flex flex-col items-start mb-16"
          data-aos="fade-up"
          data-aos-duration="900"
        >
          <span className="text-sm font-semibold bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full mb-3">
            Destaque
          </span>

          <h2 className="text-4xl font-extrabold text-gray-800">
            Um de nossos produtos principais
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl">
            Criado para transformar o atendimento da sua barbearia com tecnologia rápida, intuitiva e eficiente.
          </p>
        </div>

        {/* CARD */}
        <div
          className="
            bg-white border border-gray-200 rounded-3xl shadow-sm 
            p-12 flex flex-col md:flex-row items-start gap-14 
            hover:shadow-xl transition-all duration-300
          "
          data-aos="fade-up"
          data-aos-duration="1000"
        >

          {/* IMAGEM */}
          <div className="w-full md:w-1/2 relative" data-aos="fade-up" data-aos-duration="1100">
            <div className="absolute -top-4 -left-4 bg-indigo-500 text-white px-3 py-1 rounded-lg text-sm shadow">
              Novo
            </div>

            <img
              src={productImage}
              alt="Produto BarberTech"
              className="w-full rounded-2xl shadow-md"
            />

            <div className="absolute inset-0 rounded-2xl opacity-10 bg-gradient-to-r from-indigo-400 to-purple-500 blur-2xl"></div>
          </div>

          {/* CONTEÚDO */}
          <div className="w-full md:w-1/2" data-aos="fade-up" data-aos-duration="1200">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Sistema de Agendamentos para Barbearias
            </h3>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Um sistema moderno, rápido e intuitivo para gestão completa de horários,
              com ferramentas inteligentes que ajudam sua barbearia a crescer.
            </p>

            {/* LISTA — ÍCONES SVG PROFISSIONAIS */}
            <ul className="space-y-3 mb-10 text-gray-700">

              {/* ITEM 1 — destaque */}
              <li className="flex items-center gap-3">
                <svg 
                  className="w-6 h-6 text-indigo-600" 
                  fill="none" stroke="currentColor" strokeWidth="2" 
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9 12l2 2l4 -4" />
                </svg>

                <span className="font-semibold text-gray-800">
                  Agendamentos inteligentes sem conflitos
                </span>
              </li>

              {/* ITEM 2 */}
              <li className="flex items-center gap-3">
                <svg 
                  className="w-6 h-6 text-indigo-600" 
                  fill="none" stroke="currentColor" strokeWidth="2" 
                  viewBox="0 0 24 24"
                >
                  <path d="M10 6a2 2 0 1 1 4 0a7 7 0 0 1 3 5v3l2 2v1H5v-1l2-2v-3a7 7 0 0 1 3-5" />
                  <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
                </svg>
                Notificações automáticas e lembretes
              </li>

              {/* ITEM 3 */}
              <li className="flex items-center gap-3">
                <svg 
                  className="w-6 h-6 text-indigo-600" 
                  fill="none" stroke="currentColor" strokeWidth="2" 
                  viewBox="0 0 24 24"
                >
                  <circle cx="9" cy="7" r="4" />
                  <circle cx="17" cy="7" r="4" />
                  <circle cx="13" cy="17" r="4" />
                </svg>
                Painel do barbeiro + gestão de clientes
              </li>
            </ul>

            {/* BARRA DE RECURSOS */}
            <div
              className="bg-gray-100 rounded-xl p-5 mb-10"
              data-aos="fade-up"
              data-aos-duration="1200"
            >
              <h4 className="font-semibold text-gray-800 mb-2">Inclui também:</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Relatórios mensais, controle financeiro, histórico de clientes,
                personalização do perfil do estabelecimento e muito mais.
              </p>
            </div>

            {/* BOTÕES */}
            <div className="flex items-center gap-4" data-aos="fade-up" data-aos-duration="1350">

              {/* VER PLANOS */}
              <a
                href="#planos"
                className="
                  px-8 py-4 rounded-2xl font-semibold
                  bg-gradient-to-r from-purple-600 to-blue-600
                  text-white shadow-lg
                  hover:shadow-xl hover:scale-105
                  transition-all duration-300
                "
              >
                Ver Planos
              </a>

              {/* BOTÃO FIGMA */}
              <a
                href="https://www.figma.com/proto/xeMwuViANdjGVBil8qQjWz/Main?node-id=1-2"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-8 py-4 rounded-2xl font-semibold flex items-center gap-3
                  text-white
                  bg-gradient-to-r from-purple-600 to-blue-600
                  shadow-lg
                  hover:shadow-xl hover:scale-105
                  transition-all duration-300
                "
              >
                <img 
                  src={figmaIcon} 
                  alt="Figma" 
                  className="w-6 h-6 opacity-90"
                />
                Ver Protótipo
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
