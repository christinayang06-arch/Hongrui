'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLanguage } from '@/lib/i18n';
import clsx from 'clsx';

interface FormData {
  name: string;
  company: string;
  country: string;
  email: string;
  whatsapp: string;
  productInterest: string;
  message: string;
}

export default function ContactForm() {
  const { t } = useLanguage();
  const f = t.contact.form;
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // In production, wire to your API/email endpoint
    await new Promise((r) => setTimeout(r, 1000));
    console.log('Form submitted:', data);
    setSubmitted(true);
  };

  const fieldClass = clsx(
    'w-full bg-bg-surface border border-gold-border px-4 py-3 font-inter text-sm text-text-primary',
    'placeholder:text-text-faint focus:outline-none focus:border-gold/50 transition-colors duration-200'
  );

  const labelClass = 'label-ui text-xs text-text-muted tracking-widest block mb-2';

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className="text-gold mb-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 mx-auto">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="heading-display text-2xl text-text-primary">{f.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h3 className="heading-display text-3xl text-text-primary mb-8">{f.title}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>{f.name}</label>
          <input
            {...register('name', { required: f.errors.required })}
            className={fieldClass}
            placeholder={f.name}
          />
          {errors.name && <p className="font-inter text-red-400 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className={labelClass}>{f.company}</label>
          <input
            {...register('company', { required: f.errors.required })}
            className={fieldClass}
            placeholder={f.company}
          />
          {errors.company && <p className="font-inter text-red-400 text-xs mt-1">{errors.company.message}</p>}
        </div>

        <div>
          <label className={labelClass}>{f.country}</label>
          <input
            {...register('country', { required: f.errors.required })}
            className={fieldClass}
            placeholder={f.country}
          />
          {errors.country && <p className="font-inter text-red-400 text-xs mt-1">{errors.country.message}</p>}
        </div>

        <div>
          <label className={labelClass}>{f.email}</label>
          <input
            {...register('email', {
              required: f.errors.required,
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: f.errors.email },
            })}
            type="email"
            className={fieldClass}
            placeholder={f.email}
          />
          {errors.email && <p className="font-inter text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className={labelClass}>{f.whatsapp}</label>
          <input
            {...register('whatsapp')}
            className={fieldClass}
            placeholder="+1 234 567 8900"
          />
        </div>

        <div>
          <label className={labelClass}>{f.productInterest}</label>
          <select
            {...register('productInterest', { required: f.errors.required })}
            className={clsx(fieldClass, 'cursor-pointer')}
            defaultValue=""
          >
            <option value="" disabled className="bg-bg-elevated">—</option>
            {f.productOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-bg-elevated">
                {opt.label}
              </option>
            ))}
          </select>
          {errors.productInterest && <p className="font-inter text-red-400 text-xs mt-1">{errors.productInterest.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>{f.message}</label>
        <textarea
          {...register('message', { required: f.errors.required })}
          rows={5}
          className={clsx(fieldClass, 'resize-none')}
          placeholder={f.message}
        />
        {errors.message && <p className="font-inter text-red-400 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-gold-solid py-4 label-ui text-sm tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? '...' : f.submit}
      </button>
    </form>
  );
}
