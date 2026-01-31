"use client";

import { Scale, Building2, Shield } from "lucide-react";
import type { Category } from "@/types";

interface Step1Props {
  selected: Category | undefined;
  onSelect: (category: Category) => void;
}

const categories: { value: Category; icon: typeof Scale; title: string; subtitle: string }[] = [
  {
    value: "strafverfahren",
    icon: Scale,
    title: "Strafverfahren",
    subtitle: "Ermittlungsakte, Bu\u00dfgeldakte, Gerichtsakte",
  },
  {
    value: "behoerdenakte",
    icon: Building2,
    title: "Beh\u00f6rdenakte",
    subtitle: "F\u00fchrerscheinstelle, Bauamt, Ausl\u00e4nderbeh\u00f6rde, etc.",
  },
  {
    value: "dsgvo",
    icon: Shield,
    title: "DSGVO-Auskunft",
    subtitle: "Schufa, Versicherungen, Unternehmen",
  },
];

export function Step1Category({ selected, onSelect }: Step1Props) {
  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
        Art der Akteneinsicht
      </h2>
      <p className="text-foreground/60 mb-6">
        W&auml;hlen Sie die Kategorie, die auf Ihren Fall zutrifft.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const isSelected = selected === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => onSelect(cat.value)}
              className={`p-6 rounded-2xl border-2 text-left transition-all hover:shadow-lg ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  isSelected ? "bg-primary text-white" : "bg-foreground/5 text-foreground/40"
                }`}
              >
                <cat.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-1">
                {cat.title}
              </h3>
              <p className="text-sm text-foreground/50">{cat.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
