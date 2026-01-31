"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { KANZLEI } from "@/lib/constants";
import Link from "next/link";

function BestaetigungContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  useEffect(() => {
    if (sessionId) {
      fetch(`/api/checkout/verify?session_id=${sessionId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.orderNumber) {
            setOrderNumber(data.orderNumber);
          }
        })
        .catch(console.error);
    }
  }, [sessionId]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="glass-card rounded-2xl p-8 md:p-12">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-success" />
        </div>

        <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
          Vielen Dank f&uuml;r Ihren Auftrag!
        </h1>

        {orderNumber && (
          <div className="bg-primary/5 rounded-xl p-4 mb-6 inline-block">
            <p className="text-sm text-foreground/60">Auftragsnummer</p>
            <p className="text-xl font-bold text-primary">{orderNumber}</p>
          </div>
        )}

        <div className="space-y-4 text-foreground/60 mb-8">
          <p>Sie erhalten in K&uuml;rze eine Best&auml;tigung per E-Mail.</p>
          <p className="font-semibold text-primary">
            Die Akte wird nach Eingang eingescannt und Ihnen verschl&uuml;sselt
            per E-Mail zugesandt.
          </p>
        </div>

        <div className="bg-foreground/5 rounded-xl p-6 text-left text-sm">
          <h3 className="font-serif font-bold text-foreground mb-3">
            Kontakt
          </h3>
          <p className="text-foreground/60">
            {KANZLEI.name}
            <br />
            {KANZLEI.street}
            <br />
            {KANZLEI.postalCode} {KANZLEI.city}
            <br />
            <br />
            Tel: {KANZLEI.phone}
            <br />
            E-Mail: {KANZLEI.email}
          </p>
        </div>

        <Link
          href="/"
          className="inline-block mt-8 text-primary hover:text-primary-light underline"
        >
          Zur&uuml;ck zur Startseite
        </Link>
      </div>
    </div>
  );
}

export default function BestaetigungPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <p className="text-foreground/50">Laden...</p>
        </div>
      }
    >
      <BestaetigungContent />
    </Suspense>
  );
}
