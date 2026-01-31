"use client";

import { useState, useCallback } from "react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Step1Category } from "@/components/form/Step1Category";
import { Step2Details } from "@/components/form/Step2Details";
import { Step3Personal } from "@/components/form/Step3Personal";
import { Step4Legal } from "@/components/form/Step4Legal";
import { Step5Summary } from "@/components/form/Step5Summary";
import {
  step1Schema,
  step2StrafverfahrenSchema,
  step2BehoerdenakteSchema,
  step2DsgvoSchema,
  step3Schema,
  step4Schema,
} from "@/lib/validation";
import type { FormData, Category } from "@/types";
import type { ZodSchema } from "zod";

const TOTAL_STEPS = 5;

export default function AntragPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = useCallback(
    (field: string, value: string | string[] | boolean) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  function validateStep(step: number): boolean {
    let schema: ZodSchema | null = null;
    let data: Record<string, unknown> = {};

    switch (step) {
      case 1:
        schema = step1Schema;
        data = { category: formData.category };
        break;
      case 2:
        if (formData.category === "strafverfahren") {
          schema = step2StrafverfahrenSchema;
          data = {
            subcategory: formData.subcategory,
            bundesland: formData.bundesland,
            authorityCity: formData.authorityCity,
            authorityName: formData.authorityName,
            caseReference: formData.caseReference,
            caseReferenceUnknown: formData.caseReferenceUnknown,
            roleInCase: formData.roleInCase,
          };
        } else if (formData.category === "behoerdenakte") {
          schema = step2BehoerdenakteSchema;
          data = {
            authorityType: formData.authorityType,
            authorityTypeOther: formData.authorityTypeOther,
            bundesland: formData.bundesland,
            authorityCity: formData.authorityCity,
            caseReference: formData.caseReference,
            description: formData.description,
          };
        } else if (formData.category === "dsgvo") {
          schema = step2DsgvoSchema;
          data = {
            dsgvoType: formData.dsgvoType,
            companyName: formData.companyName,
            customerNumber: formData.customerNumber,
            dsgvoDataRequests: formData.dsgvoDataRequests,
          };
        }
        break;
      case 3:
        schema = step3Schema;
        data = {
          salutation: formData.salutation,
          title: formData.title,
          firstName: formData.firstName,
          lastName: formData.lastName,
          birthDate: formData.birthDate,
          birthPlace: formData.birthPlace,
          street: formData.street,
          postalCode: formData.postalCode,
          city: formData.city,
          email: formData.email,
          phone: formData.phone,
          nationality: formData.nationality,
        };
        break;
      case 4:
        schema = step4Schema;
        data = {
          privacyAccepted: formData.privacyAccepted,
          mandatsvereinbarungAccepted: formData.mandatsvereinbarungAccepted,
          mandateAccepted: formData.mandateAccepted,
          powerOfAttorneyAccepted: formData.powerOfAttorneyAccepted,
          withdrawalWaiverAccepted: formData.withdrawalWaiverAccepted,
        };
        break;
      default:
        return true;
    }

    if (!schema) return true;

    const result = schema.safeParse(data);
    if (result.success) {
      setErrors({});
      return true;
    }

    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0]?.toString();
      if (field && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    setErrors(fieldErrors);
    return false;
  }

  function handleNext() {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleGoToStep(step: number) {
    setErrors({});
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCategorySelect(category: Category) {
    updateField("category", category);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Fehler bei der Zahlungsverarbeitung. Bitte versuchen Sie es erneut.");
      }
    } catch {
      alert("Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

      <div className="glass-card rounded-2xl p-6 md:p-8">
        {currentStep === 1 && (
          <Step1Category
            selected={formData.category}
            onSelect={handleCategorySelect}
          />
        )}

        {currentStep === 2 && (
          <Step2Details
            formData={formData}
            onChange={updateField}
            errors={errors}
          />
        )}

        {currentStep === 3 && (
          <Step3Personal
            formData={formData}
            onChange={updateField}
            errors={errors}
          />
        )}

        {currentStep === 4 && (
          <Step4Legal
            formData={formData}
            onChange={updateField}
            errors={errors}
          />
        )}

        {currentStep === 5 && (
          <Step5Summary
            formData={formData}
            onGoToStep={handleGoToStep}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )}
      </div>

      {/* Navigation Buttons */}
      {currentStep > 1 && (
        <div className="flex justify-between mt-6">
          <button
            type="button"
            onClick={handleBack}
            className="px-6 py-3 border border-foreground/15 rounded-xl text-foreground/70 hover:bg-white/50 transition font-medium"
          >
            Zur&uuml;ck
          </button>
          {currentStep < TOTAL_STEPS && (
            <button
              type="button"
              onClick={handleNext}
              className="shimmer-btn px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-colors font-semibold"
            >
              Weiter
            </button>
          )}
        </div>
      )}
    </div>
  );
}
