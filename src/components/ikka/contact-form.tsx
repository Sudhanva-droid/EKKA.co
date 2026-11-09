import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitProjectLead } from "@/lib/ikka.functions";
import { budgetRanges, contactServices, timelines } from "@/lib/ikka-data";

const browserSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  details: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(5000),
  consent: z
    .boolean()
    .refine(Boolean, "Please confirm that we can contact you about this enquiry."),
});

export function ContactForm({ selectedService = "" }: { selectedService?: string }) {
  const submit = useServerFn(submitProjectLead);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");
  const [validation, setValidation] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const selected = values.getAll("services").map(String);
    const parsed = browserSchema.safeParse({
      name: values.get("name"),
      email: values.get("email"),
      details: values.get("details"),
      consent: values.get("consent") === "on",
    });
    if (!parsed.success) {
      setValidation(parsed.error.issues[0]?.message ?? "Check the required fields.");
      setResult("idle");
      return;
    }
    setValidation("");
    setBusy(true);
    setResult("idle");
    try {
      const response = await submit({
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          phone: String(values.get("phone") ?? ""),
          company: String(values.get("company") ?? ""),
          websiteUrl: String(values.get("website") ?? ""),
          services: selected,
          budgetRange: String(values.get("budget") ?? ""),
          timeline: String(values.get("timeline") ?? ""),
          projectDetails: parsed.data.details,
          consentToContact: true,
          consentToMarketing: values.get("marketing") === "on",
          leadSource: "Website enquiry",
          faxOnly: String(values.get("faxOnly") ?? ""),
        },
      });
      setResult(response.ok ? "success" : "error");
      if (response.ok) form.reset();
    } catch {
      setResult("error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form ikka-card" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="form-field">
          <Label htmlFor="contact-name">
            Your name <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-name"
            name="name"
            placeholder="Name"
            autoComplete="name"
            required
            maxLength={120}
          />
        </div>
        <div className="form-field">
          <Label htmlFor="contact-email">
            Email address <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            maxLength={254}
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <Label htmlFor="contact-phone">Phone</Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="Optional"
            autoComplete="tel"
            maxLength={40}
          />
        </div>
        <div className="form-field">
          <Label htmlFor="contact-company">Company</Label>
          <Input
            id="contact-company"
            name="company"
            placeholder="Optional"
            autoComplete="organization"
            maxLength={160}
          />
        </div>
      </div>
      <div className="form-field">
        <Label htmlFor="contact-website">Existing website</Label>
        <Input
          id="contact-website"
          name="website"
          type="url"
          placeholder="https://"
          autoComplete="url"
          maxLength={2048}
        />
      </div>
      <fieldset className="form-field">
        <legend>What do you need?</legend>
        <div className="check-grid">
          {contactServices.map((service) => (
            <label key={service} className="check-option">
              <input
                type="checkbox"
                name="services"
                value={service}
                defaultChecked={service === selectedService}
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form-row">
        <div className="form-field">
          <Label htmlFor="contact-budget">Budget range</Label>
          <select id="contact-budget" name="budget" defaultValue="">
            <option value="">Select a range</option>
            {budgetRanges.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <Label htmlFor="contact-timeline">Timeline</Label>
          <select id="contact-timeline" name="timeline" defaultValue="">
            <option value="">Select a timeline</option>
            {timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-field">
        <Label htmlFor="contact-details">
          Tell us about the project <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          id="contact-details"
          name="details"
          placeholder="What are you building, and what would success look like?"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
        />
      </div>
      <div className="form-honeypot" aria-hidden="true">
        <Label htmlFor="contact-fax">Fax</Label>
        <Input id="contact-fax" name="faxOnly" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent-option">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that ekka may contact me about this enquiry. <a href="/privacy">Privacy</a>
        </span>
      </label>
      <label className="consent-option consent-option--optional">
        <input type="checkbox" name="marketing" />
        <span>Send me occasional updates about ekka’s work. Optional.</span>
      </label>
      {validation && (
        <p className="form-message form-message--error" role="alert">
          {validation}
        </p>
      )}
      {result === "success" && (
        <p className="form-message form-message--success" role="status">
          <Check /> Thanks for reaching out. Your enquiry has been received.
        </p>
      )}
      {result === "error" && (
        <p className="form-message form-message--error" role="alert">
          We couldn’t submit your enquiry just now. Your details are still here — please try again.
        </p>
      )}
      <Button type="submit" className="form-submit" disabled={busy}>
        {busy ? (
          <>
            Sending <LoaderCircle className="animate-spin" />
          </>
        ) : (
          <>
            Send enquiry <ArrowRight />
          </>
        )}
      </Button>
      <p className="form-required-note">* Required fields</p>
    </form>
  );
}
