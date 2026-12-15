import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { DivisionId, SiteContent } from '../data/content';

interface ContactSectionProps {
  content: SiteContent;
  selectedCategory: DivisionId | 'corporate';
}

export function ContactSection({ content, selectedCategory }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<string>(selectedCategory);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCategory(selectedCategory);
  }, [selectedCategory]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !company.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(content.contact.form.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg(content.contact.form.errorInvalidEmail);
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrorMsg(null);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Corporate Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#1E4939] mb-3">
              {content.contact.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-[#1C211E] mb-5">
              {content.contact.title}
            </h2>
            <p className="text-base text-[#5A635E] leading-relaxed mb-10 max-w-lg">
              {content.contact.subtitle}
            </p>

            <div className="bg-[#F7F6F2] border border-[#E5E3DC] rounded-2xl p-7 divide-y divide-[#E5E3DC]">
              <div className="pb-5">
                <div className="text-xs font-semibold text-[#1E4939] mb-1.5">
                  {content.contact.hqLabel}
                </div>
                <p className="text-sm text-[#1C211E] font-medium leading-relaxed">
                  {content.contact.hqAddress}
                </p>
              </div>

              <div className="py-5">
                <div className="text-xs font-semibold text-[#1E4939] mb-1.5">
                  {content.contact.phoneLabel}
                </div>
                <a
                  href={`tel:${content.contact.phoneValue.replace(/[^+\d]/g, '')}`}
                  className="text-sm font-mono tabular-nums text-[#1C211E] hover:text-[#1E4939] transition-colors"
                  dir="ltr"
                >
                  {content.contact.phoneValue}
                </a>
              </div>

              <div className="py-5">
                <div className="text-xs font-semibold text-[#1E4939] mb-1.5">
                  {content.contact.emailLabel}
                </div>
                <a
                  href={`mailto:${content.contact.emailValue}`}
                  className="text-sm font-mono text-[#1C211E] hover:text-[#1E4939] transition-colors"
                  dir="ltr"
                >
                  {content.contact.emailValue}
                </a>
              </div>

              <div className="pt-5">
                <div className="text-xs font-semibold text-[#1E4939] mb-1.5">
                  {content.contact.hoursLabel}
                </div>
                <p className="text-sm text-[#5A635E]">{content.contact.hoursValue}</p>
              </div>
            </div>
          </div>

          {/* Right: B2B Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F6F2] border border-[#E5E3DC] rounded-2xl p-7 sm:p-10 lg:p-12">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-xl bg-[#1E4939] text-[#C59B57] flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#1C211E] mb-3">
                    {content.contact.form.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A635E] leading-relaxed mb-8">
                    {content.contact.form.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    {content.contact.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1C211E] mb-2"
                      >
                        {content.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={content.contact.form.namePlaceholder}
                        className="w-full min-h-[44px] bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] placeholder:text-[#5A635E]/60 focus:outline-none focus:border-[#1E4939]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[#1C211E] mb-2"
                      >
                        {content.contact.form.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={content.contact.form.companyPlaceholder}
                        className="w-full min-h-[44px] bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] placeholder:text-[#5A635E]/60 focus:outline-none focus:border-[#1E4939]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#1C211E] mb-2"
                      >
                        {content.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={content.contact.form.emailPlaceholder}
                        className="w-full min-h-[44px] bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] placeholder:text-[#5A635E]/60 focus:outline-none focus:border-[#1E4939]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#1C211E] mb-2"
                      >
                        {content.contact.form.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={content.contact.form.phonePlaceholder}
                        className="w-full min-h-[44px] bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] placeholder:text-[#5A635E]/60 focus:outline-none focus:border-[#1E4939]"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-semibold text-[#1C211E] mb-2"
                    >
                      {content.contact.form.categoryLabel}
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full min-h-[44px] bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] focus:outline-none focus:border-[#1E4939]"
                    >
                      {content.contact.form.categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#1C211E] mb-2"
                    >
                      {content.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={content.contact.form.messagePlaceholder}
                      className="w-full bg-white border border-[#E5E3DC] rounded-xl px-4 py-3 text-sm text-[#1C211E] placeholder:text-[#5A635E]/60 focus:outline-none focus:border-[#1E4939]"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="min-h-[44px] w-full sm:w-auto bg-[#1E4939] hover:bg-[#133126] text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <span>{content.contact.form.submitLabel}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
