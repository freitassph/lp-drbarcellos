import React from 'react';

const Methodology: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Escuta Ativa & Anamnese",
      desc: "A avaliação começa com uma escuta atenta da história familiar, do contexto escolar e das particularidades do desenvolvimento da criança."
    },
    {
      num: "02",
      title: "Avaliação do Desenvolvimento",
      desc: "Avaliação clínica do desenvolvimento, considerando aspectos cognitivos, motores, comportamentais, familiares e escolares."
    },
    {
      num: "03",
      title: "Orientações e Acompanhamento",
      desc: "Quando indicado, são fornecidas orientações à família, à escola e à equipe multiprofissional, com registro adequado em prontuário."
    }
  ];

  return (
    <section id="metodo" className="py-24 lg:py-36 bg-med-offwhite relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header - Centered for elegance */}
        <div className="mb-20 lg:mb-32 text-center max-w-3xl mx-auto reveal-on-scroll">
          <span className="text-med-sage text-[10px] font-bold uppercase tracking-widest-nav mb-4 block">
            Nossa Abordagem
          </span>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-med-navy leading-tight mb-6">
            Avaliação cuidadosa, <br/>
            <span className="italic text-med-stone/60">orientação com clareza e acolhimento.</span>
          </h2>
        </div>

        {/* Minimalist List Layout */}
        <div className="grid lg:grid-cols-3 gap-0 lg:divide-x divide-med-sage/10 border-t border-b border-med-sage/10">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group relative p-8 lg:p-12 transition-all duration-700 hover:bg-white hover:shadow-elevation-1 reveal-on-scroll"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-8 lg:mb-12 flex justify-between items-start">
                <span className="font-serif text-4xl lg:text-5xl text-med-sage/30 group-hover:text-med-sage transition-colors duration-500">
                  {step.num}
                </span>
                <div className="w-12 h-[1px] bg-med-sage/20 group-hover:w-20 group-hover:bg-med-sage transition-all duration-700"></div>
              </div>
              
              <h3 className="text-med-navy font-serif text-xl lg:text-2xl mb-4 lg:mb-6 group-hover:text-med-sage transition-colors duration-500">
                {step.title}
              </h3>
              
              <p className="text-sm lg:text-base text-med-stone font-light leading-loose text-justify lg:text-left">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Methodology;
