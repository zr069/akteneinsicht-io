interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const stepNames = [
  "Kategorie",
  "Details",
  "Pers\u00f6nliche Daten",
  "Rechtliches",
  "Zusammenfassung",
];

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-2">
        {stepNames.map((name, index) => {
          const step = index + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          return (
            <div key={step} className="flex flex-col items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-1 transition-colors ${
                  isCompleted
                    ? "bg-success text-white"
                    : isActive
                    ? "bg-primary text-white"
                    : "bg-foreground/10 text-foreground/40"
                }`}
              >
                {isCompleted ? "\u2713" : step}
              </div>
              <span
                className={`text-xs text-center hidden sm:block ${
                  isActive ? "text-primary font-semibold" : "text-foreground/40"
                }`}
              >
                {name}
              </span>
            </div>
          );
        })}
      </div>
      <div className="w-full bg-foreground/10 rounded-full h-1.5">
        <div
          className="bg-primary h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>
    </div>
  );
}
