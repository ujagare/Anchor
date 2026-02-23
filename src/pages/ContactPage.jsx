import React, { useMemo, useState } from "react";
import { CalendarDays, MapPin, Users, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { contactInfo, faqs, whatsappLink } from "../data/mockData";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  city: "",
  guests: "",
  budget: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isValidEmail = (value) => /\S+@\S+\.\S+/.test(value);

  const validate = () => {
    const next = {};

    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    if (!form.eventType.trim()) next.eventType = "Please select event type.";
    if (!form.eventDate.trim()) next.eventDate = "Please select event date.";
    if (!form.city.trim()) next.city = "Please enter event city.";
    if (!form.message.trim()) next.message = "Please share event requirements.";
    if (form.email && !isValidEmail(form.email)) next.email = "Please enter a valid email.";

    return next;
  };

  const whatsappMessage = useMemo(() => {
    return [
      "Hi Megha, I want to check hosting availability.",
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Email: ${form.email || "-"}`,
      `Event Type: ${form.eventType || "-"}`,
      `Event Date: ${form.eventDate || "-"}`,
      `City: ${form.city || "-"}`,
      `Expected Guests: ${form.guests || "-"}`,
      `Budget Range: ${form.budget || "-"}`,
      `Details: ${form.message || "-"}`,
    ].join("\n");
  }, [form]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);
    setSubmitted(true);

    const base = whatsappLink.includes("text=") ? whatsappLink.split("text=")[0] + "text=" : whatsappLink + "&text=";
    const whatsappUrl = `${base}${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a High-Impact Event Host"
        subtitle="Share your event details and get a tailored flow with hosting format, engagement ideas, and timeline structure."
      />

      <section className="pb-24 page-shell">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
          <Reveal>
            <div className="card-lux p-7 space-y-6 h-full">
              <div>
                <h2 className="text-3xl font-playfair text-white">Booking Checklist</h2>
                <p className="text-white/60 text-sm mt-2 font-inter">Share this information for quick and accurate availability response.</p>
              </div>

              <div className="space-y-4 text-white/70 font-inter text-sm">
                <p className="flex gap-3"><CalendarDays size={16} className="text-[var(--accent)] mt-0.5" /> Event date and start-end timing</p>
                <p className="flex gap-3"><MapPin size={16} className="text-[var(--accent)] mt-0.5" /> Venue city and audience profile</p>
                <p className="flex gap-3"><Users size={16} className="text-[var(--accent)] mt-0.5" /> Approx guest count and event type</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-inter text-white/70 space-y-2">
                <p><span className="text-white">Phone:</span> {contactInfo.phone}</p>
                <p><span className="text-white">Email:</span> {contactInfo.email}</p>
                <p><span className="text-white">Base City:</span> {contactInfo.primaryCity}</p>
                <p><span className="text-white">Response:</span> {contactInfo.responseWindow}</p>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-white font-inter">Frequently Asked</p>
                {faqs.slice(0, 2).map((item) => (
                  <div key={item.question} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-white text-sm font-inter">{item.question}</p>
                    <p className="text-white/55 text-xs font-inter mt-1 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="card-lux p-7 md:p-8 space-y-5">
              <div>
                <h3 className="text-3xl font-playfair text-white">Event Inquiry Form</h3>
                <p className="text-white/60 text-sm mt-2 font-inter">Fill this form. On submit, a pre-filled WhatsApp message will open automatically.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" value={form.name} onChange={onChange} error={errors.name} required />
                <Field label="Phone Number" name="phone" value={form.phone} onChange={onChange} error={errors.phone} required />
                <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
                <SelectField
                  label="Event Type"
                  name="eventType"
                  value={form.eventType}
                  onChange={onChange}
                  error={errors.eventType}
                  options={["Wedding", "Sangeet", "Corporate", "Birthday", "Anniversary", "Other"]}
                  required
                />
                <Field label="Event Date" name="eventDate" type="date" value={form.eventDate} onChange={onChange} error={errors.eventDate} required />
                <Field label="Event City" name="city" value={form.city} onChange={onChange} error={errors.city} required />
                <Field label="Expected Guests" name="guests" value={form.guests} onChange={onChange} />
                <SelectField
                  label="Budget Range"
                  name="budget"
                  value={form.budget}
                  onChange={onChange}
                  options={["Below 25K", "25K-50K", "50K-1L", "1L+", "Need Suggestion"]}
                />
              </div>

              <Field
                label="Event Details"
                name="message"
                value={form.message}
                onChange={onChange}
                error={errors.message}
                required
                textarea
                placeholder="Share event flow, audience type, venue, and expectations..."
              />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3 rounded-full bg-[var(--accent)] text-black font-semibold text-sm font-inter hover:bg-[var(--accent-soft)] transition-colors disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Inquiry"}
                </button>
                {submitted ? (
                  <p className="text-sm text-emerald-300 font-inter inline-flex items-center gap-2">
                    <CheckCircle2 size={16} /> Form captured. WhatsApp draft opened.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
};

const Field = ({ label, name, value, onChange, error, required, type = "text", textarea = false, placeholder }) => {
  const base =
    "w-full rounded-xl bg-[#0f1218] border border-white/10 px-4 py-3 text-sm text-white font-inter outline-none focus:border-[var(--accent)]/60 transition-colors";

  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-white/55 font-inter mb-2">
        {label} {required ? "*" : ""}
      </span>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={5}
          className={base}
          placeholder={placeholder}
        />
      ) : (
        <input name={name} value={value} onChange={onChange} type={type} className={base} placeholder={placeholder} />
      )}
      {error ? <span className="text-xs text-rose-300 font-inter mt-1 block">{error}</span> : null}
    </label>
  );
};

const SelectField = ({ label, name, value, onChange, options, error, required }) => {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-white/55 font-inter mb-2">
        {label} {required ? "*" : ""}
      </span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl bg-[#0f1218] border border-white/10 px-4 py-3 text-sm text-white font-inter outline-none focus:border-[var(--accent)]/60 transition-colors"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-rose-300 font-inter mt-1 block">{error}</span> : null}
    </label>
  );
};

export default ContactPage;
