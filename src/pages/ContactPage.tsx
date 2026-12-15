import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Routine Advice');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-4 pt-6 pb-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left info */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[28px] bg-[#FCE3E6] p-8 sm:p-11 lg:col-span-5"
        >
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A3202F]">
            Contact us
          </p>
          <h1 className="mt-2 text-[32px] leading-tight font-bold tracking-[-0.025em] text-[#3D0E16] sm:text-[38px]">
            We are here to{' '}
            <em className="font-serif font-medium italic text-[#A3202F]">
              help.
            </em>
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#703C44]">
            Questions about layering, shipping, or finding your ideal cleanser?
            Our care team replies within one business day.
          </p>

          <div className="mt-8 space-y-5 text-sm text-[#3D0E16]">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A3202F]" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-[#703C44]">care@softlyskin.in</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A3202F]" />
              <div>
                <p className="font-semibold">Care Hours</p>
                <p className="text-[#703C44]">Monday – Saturday, 10 a.m. – 6 p.m. IST</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3202F]" />
              <div>
                <p className="font-semibold">Studio</p>
                <p className="text-[#703C44]">Indiranagar, Bengaluru 560038</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right form */}
        <div className="rounded-[28px] bg-[#FCE3E6] p-8 sm:p-11 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#A3202F]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#3D0E16]">
                Message received
              </h2>
              <p className="mt-2 max-w-sm text-sm text-[#703C44]">
                Thank you, {name}. Our skincare specialists will write back to{' '}
                <span className="font-medium text-[#3D0E16]">{email}</span> soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 rounded-full bg-[#A3202F] px-6 py-3 text-sm font-medium text-white hover:bg-[#8A1926]"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold tracking-[0.06em] uppercase text-[#3D0E16]"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Aanya Sharma"
                  className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-sm text-[#3D0E16] placeholder-[#703C44]/50 focus:outline-none focus:ring-2 focus:ring-[#A3202F]"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-[#A3202F]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-[0.06em] uppercase text-[#3D0E16]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-sm text-[#3D0E16] placeholder-[#703C44]/50 focus:outline-none focus:ring-2 focus:ring-[#A3202F]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#A3202F]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold tracking-[0.06em] uppercase text-[#3D0E16]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full rounded-2xl bg-white px-4 py-3 text-sm text-[#3D0E16] focus:outline-none focus:ring-2 focus:ring-[#A3202F]"
                  >
                    <option value="Routine Advice">Routine Advice</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Ingredients & Testing">
                      Ingredients & Testing
                    </option>
                    <option value="Press & Partnerships">
                      Press & Partnerships
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-[0.06em] uppercase text-[#3D0E16]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell us a little about your skin type or order question..."
                  className="mt-2 w-full resize-none rounded-2xl bg-white px-4 py-3 text-sm text-[#3D0E16] placeholder-[#703C44]/50 focus:outline-none focus:ring-2 focus:ring-[#A3202F]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#A3202F]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#A3202F] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#8A1926]"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
