'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', type: 'client', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? 'Erreur lors de l\'envoi');
      else setSuccess(true);
    } catch {
      setError('Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <div className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-inverted mb-2">Nous Contacter</h1>
          <p className="text-gray-400">Notre équipe est à votre disposition</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Coordonnées */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-secondary mb-6">Coordonnées</h2>
            <div className="space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  ),
                  title: 'Siège social',
                  content: 'Croisement des avenues du Bas-Congo et du Marché\nCommune de la Gombe, Kinshasa, RDC',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  title: 'Téléphone',
                  content: '+243 819 901 234\n+243 999 938 899',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: 'Email',
                  content: 'info@beltexco.com',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-medium text-secondary text-sm">{item.title}</p>
                    <p className="text-text-light text-sm mt-0.5 whitespace-pre-line">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-surface-alt border border-border">
              <h3 className="font-heading font-semibold text-secondary mb-2">Horaires d'ouverture</h3>
              <div className="text-sm text-text-light space-y-1">
                <p>Lundi — Vendredi : 8h00 — 17h00</p>
                <p>Samedi : 8h00 — 13h00</p>
                <p>Dimanche : Fermé</p>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-secondary mb-6">Envoyer un message</h2>
            {success ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <p className="text-4xl mb-3">✅</p>
                <p className="font-semibold text-green-700 mb-2">Message envoyé avec succès !</p>
                <p className="text-sm text-green-600">Notre équipe vous répondra dans les meilleurs délais.</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 border border-border shadow-card">
                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-danger">{error}</div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input label="Nom complet" name="name" value={form.name} onChange={handleChange} required />
                  <Input label="Adresse email" name="email" type="email" value={form.email} onChange={handleChange} required />
                  <Select label="Vous êtes" name="type" value={form.type} onChange={handleChange}>
                    <option value="client">Client</option>
                    <option value="distributeur">Distributeur</option>
                    <option value="fournisseur">Fournisseur</option>
                  </Select>
                  <Input label="Sujet" name="subject" value={form.subject} onChange={handleChange} required />
                  <Textarea label="Message" name="message" value={form.message} onChange={handleChange} rows={5} required />
                  <Button type="submit" loading={submitting} size="lg" className="w-full">
                    Envoyer le message
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
