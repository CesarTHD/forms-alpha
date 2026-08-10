"use client";

import { useState } from "react";
import { AlphaLogo, AlphaMark } from "./components/AlphaLogo";
import { ProgressBar } from "./components/ProgressBar";
import { ScaleInput } from "./components/ScaleInput";

type Step = "intro" | "nps" | "csat" | "cev" | "ces" | "closing" | "done";

type FormData = {
  nps: number | null;
  nps_comentario: string;
  csat_atendimento: number | null;
  csat_resultado: number | null;
  csat_entregas: number | null;
  csat_comentario: string;
  cev_seguranca: number | null;
  cev_valorizacao: number | null;
  cev_comentario: string;
  ces_facilidade: number | null;
  ces_comentario: string;
  pergunta_final: string;
};

const INITIAL_DATA: FormData = {
  nps: null,
  nps_comentario: "",
  csat_atendimento: null,
  csat_resultado: null,
  csat_entregas: null,
  csat_comentario: "",
  cev_seguranca: null,
  cev_valorizacao: null,
  cev_comentario: "",
  ces_facilidade: null,
  ces_comentario: "",
  pergunta_final: "",
};

const STEP_INDEX: Record<Step, number> = {
  intro: 0,
  nps: 1,
  csat: 2,
  cev: 3,
  ces: 4,
  closing: 5,
  done: 5,
};

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-sm sm:p-8">
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#F5A100]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#F5A100]">
      {children}
    </span>
  );
}

function OpenQuestion({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="mt-5">
      <label className="mb-2 block text-sm text-neutral-400">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full resize-none rounded-xl border border-neutral-700 bg-neutral-800 p-3 text-sm text-neutral-100 outline-none placeholder:text-neutral-400 focus:border-[#F5A100] focus:bg-neutral-800 focus:ring-2 focus:ring-[#F5A100]/20"
      />
    </div>
  );
}

function NavButtons({
  onBack,
  onNext,
  nextDisabled,
  nextLabel = "Continuar",
}: {
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
}) {
  return (
    <div className="mt-7 flex items-center justify-between gap-3">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-4 py-2.5 text-sm font-medium text-neutral-400 hover:text-neutral-200"
        >
          Voltar
        </button>
      ) : (
        <span />
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="rounded-full bg-[#F5A100] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DE9200] disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-400"
      >
        {nextLabel}
      </button>
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState<Step>("intro");
  const [data, setData] = useState<FormData>(INITIAL_DATA);

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const progress = (STEP_INDEX[step] / 5) * 100;

  return (
    <div className="flex min-h-full flex-1 flex-col bg-neutral-950">
      <header className="border-b border-neutral-800">
        <div className="mx-auto flex w-full max-w-md items-center justify-between px-4 py-4">
          <AlphaLogo />
        </div>
        {step !== "intro" && step !== "done" && (
          <div className="mx-auto w-full max-w-md px-4 pb-4">
            <ProgressBar percent={progress} />
            <p className="mt-1.5 text-xs text-neutral-400">
              Etapa {STEP_INDEX[step]} de 5
            </p>
          </div>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-6">
        {step === "intro" && (
          <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
            {/* <AlphaMark className="mb-6 h-16 w-16" /> */}
            <img src="/logo-alpha.png" width={80} alt="" />
            <h1 className="text-2xl font-bold mt-6 text-white">
              O que você acha da Alpha?
            </h1>
            <p className="mt-3 max-w-xs text-sm text-neutral-400">
              Sua opinião ajuda a gente a melhorar o marketing do seu
              restaurante. Leva menos de 2 minutos.
            </p>
            <button
              type="button"
              onClick={() => setStep("nps")}
              className="mt-8 w-full rounded-full bg-[#F5A100] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DE9200]"
            >
              Começar
            </button>
          </div>
        )}

        {step === "nps" && (
          <Card>
            <SectionLabel>Recomendação</SectionLabel>
            <h2 className="mt-3 text-lg font-semibold text-white">
              Em uma escala de 0 a 10, qual a probabilidade de você recomendar
              a Assessoria Alpha a outro empresário / dono de restaurante?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.nps}
                onChange={(v) => set("nps", v)}
                leftLabel="De forma alguma recomendaria"
                rightLabel="Com certeza recomendaria"
              />
            </div>
            <NavButtons
              onBack={() => setStep("intro")}
              onNext={() => setStep("csat")}
              nextDisabled={data.nps === null}
            />
          </Card>
        )}

        {step === "csat" && (
          <Card>
            <SectionLabel>Satisfação</SectionLabel>
            <h2 className="mt-3 text-lg font-semibold text-white">
              De 0 a 10, o quão satisfeito você está com o atendimento da
              Alpha (agilidade, cordialidade, disponibilidade e clareza da
              equipe)?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.csat_atendimento}
                onChange={(v) => set("csat_atendimento", v)}
                leftLabel="Totalmente insatisfeito"
                rightLabel="Totalmente satisfeito"
              />
            </div>

            <h2 className="mt-8 text-lg font-semibold text-white">
              De 0 a 10, o quão satisfeito você está com os resultados que a
              Alpha vem entregando para você?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.csat_resultado}
                onChange={(v) => set("csat_resultado", v)}
                leftLabel="Totalmente insatisfeito"
                rightLabel="Totalmente satisfeito"
              />
            </div>

            <h2 className="mt-8 text-lg font-semibold text-white">
              De 0 a 10, o quão satisfeito você está com as entregas da Alpha
              (relatórios, ideias, estratégias e qualidade dos materiais)?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.csat_entregas}
                onChange={(v) => set("csat_entregas", v)}
                leftLabel="Totalmente insatisfeito"
                rightLabel="Totalmente satisfeito"
              />
            </div>

            <NavButtons
              onBack={() => setStep("nps")}
              onNext={() => setStep("cev")}
              nextDisabled={
                data.csat_atendimento === null ||
                data.csat_resultado === null ||
                data.csat_entregas === null
              }
            />
          </Card>
        )}

        {step === "cev" && (
          <Card>
            <SectionLabel>Valor emocional</SectionLabel>
            <h2 className="mt-3 text-lg font-semibold text-white">
              De 0 a 10, o quanto você se sente seguro e tranquilo por ter a
              Alpha cuidando do marketing da sua empresa?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.cev_seguranca}
                onChange={(v) => set("cev_seguranca", v)}
                leftLabel="Nada"
                rightLabel="Totalmente"
              />
            </div>

            <h2 className="mt-8 text-lg font-semibold text-white">
              De 0 a 10, o quanto você se sente valorizado e bem cuidado como
              cliente da Alpha?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.cev_valorizacao}
                onChange={(v) => set("cev_valorizacao", v)}
                leftLabel="Nada"
                rightLabel="Totalmente"
              />
            </div>

            <NavButtons
              onBack={() => setStep("csat")}
              onNext={() => setStep("ces")}
              nextDisabled={
                data.cev_seguranca === null || data.cev_valorizacao === null
              }
            />
          </Card>
        )}

        {step === "ces" && (
          <Card>
            <SectionLabel>Esforço</SectionLabel>
            <h2 className="mt-3 text-lg font-semibold text-white">
              De 0 a 10, quando se tem algum problema, o quão fácil é resolver
              com a Alpha?
            </h2>
            <div className="mt-5">
              <ScaleInput
                value={data.ces_facilidade}
                onChange={(v) => set("ces_facilidade", v)}
                leftLabel="Muito difícil, precisei insistir muito"
                rightLabel="Muito fácil, resolvido sem esforço"
              />
            </div>
            <NavButtons
              onBack={() => setStep("cev")}
              onNext={() => setStep("closing")}
              nextDisabled={data.ces_facilidade === null}
            />
          </Card>
        )}

        {step === "closing" && (
          <Card>
            <SectionLabel>Para fechar</SectionLabel>
            <h2 className="mt-3 text-lg font-semibold text-white">
              Se você fosse um dos donos da Assessoria Alpha, o que você
              faria de diferente se estivesse na gestão da equipe que
              gerencia sua empresa?
            </h2>
            <OpenQuestion
              label="Sua resposta (opcional)"
              value={data.pergunta_final}
              onChange={(v) => set("pergunta_final", v)}
              placeholder="Escreva aqui..."
            />
            <NavButtons
              onBack={() => setStep("ces")}
              onNext={() => setStep("done")}
              nextLabel="Enviar"
            />
          </Card>
        )}

        {step === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
            <img src="/logo-alpha.png" width={80} alt="" />
            <h1 className="text-2xl mt-6 font-bold text-white">
              Muito obrigado!
            </h1>
            <p className="mt-3 max-w-xs text-sm text-neutral-400">
              Sua resposta foi registrada. Ela nos ajuda a melhorar o
              trabalho que fazemos pelo seu restaurante todos os dias.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
