import { useState } from "react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const PROJECT_TYPES = ["Residencial", "Comercial", "Interiores", "Reforma"];
const STATUS_OPTIONS = [
  "Já tenho o lote",
  "Reforma em imóvel existente",
  "Ainda estou buscando o terreno",
];

const TOTAL_STEPS = 3;

export default function BriefingForm() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    projectType: "",
    status: "",
    name: "",
    phone: "",
  });

  const canAdvance =
    (step === 1 && answers.projectType) ||
    (step === 2 && answers.status) ||
    step === 3;

  function next() {
    if (step < TOTAL_STEPS) setStep(step + 1);
  }

  function back() {
    if (step > 1) setStep(step - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!answers.name || !answers.phone) return;
    const url = buildWhatsAppUrl(answers);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="briefing" className="bg-earth text-sand">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <p className="uppercase tracking-widest text-copper text-sm mb-2 text-center">
          Comece Agora
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-center mb-10">
          Conte-nos sobre o seu projeto
        </h2>

        <div className="h-1.5 bg-sand/20 rounded-full overflow-hidden mb-10">
          <div
            className="h-full bg-copper transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <Step
              title="Que tipo de projeto você precisa?"
              options={PROJECT_TYPES}
              selected={answers.projectType}
              onSelect={(v) => setAnswers({ ...answers, projectType: v })}
            />
          )}

          {step === 2 && (
            <Step
              title="Qual a situação do seu imóvel?"
              options={STATUS_OPTIONS}
              selected={answers.status}
              onSelect={(v) => setAnswers({ ...answers, status: v })}
            />
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl mb-4">Como podemos te chamar?</h3>
              <input
                type="text"
                placeholder="Seu nome"
                value={answers.name}
                onChange={(e) => setAnswers({ ...answers, name: e.target.value })}
                required
                className="w-full rounded-lg px-4 py-3 text-graphite placeholder:text-graphite/50"
              />
              <input
                type="tel"
                placeholder="Seu WhatsApp"
                value={answers.phone}
                onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                required
                className="w-full rounded-lg px-4 py-3 text-graphite placeholder:text-graphite/50"
              />
            </div>
          )}

          <div className="mt-10 flex justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 1}
              className="px-5 py-2 rounded-full border border-sand/40 disabled:opacity-30"
            >
              Voltar
            </button>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={next}
                disabled={!canAdvance}
                className="px-6 py-2 rounded-full bg-copper text-graphite font-medium disabled:opacity-40"
              >
                Próximo
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2 rounded-full bg-copper text-graphite font-medium"
              >
                Enviar pelo WhatsApp
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Step({ title, options, selected, onSelect }) {
  return (
    <div>
      <h3 className="font-serif text-xl mb-4">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((option) => (
          <button
            type="button"
            key={option}
            onClick={() => onSelect(option)}
            className={`text-left px-4 py-3 rounded-lg border transition-colors ${
              selected === option
                ? "bg-copper text-graphite border-copper"
                : "border-sand/30 hover:border-copper"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
