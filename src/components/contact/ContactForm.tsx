'use client'

import React, { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import Input from '@/components/contact/Input'
import TextArea from '@/components/contact/TextArea'

const DEPARTMENTS = [
  'Dermatologists',
  'Neurologists',
  'Oncologists',
  'Surgeons',
  'Psychiatrists',
  'Gastroenterology',
  'Nephrology',
  'Endocrinology',
] as const

const DOCTORS = [
  'Antonio Damasio, NEU',
  'Sandra Lee, DER',
  'Rachel Dultz, ONC',
  'Robert Spetzler, SUR',
  'Daniel Amen, PSY',
  'Kenneth Brown, GAS',
  'M. Amin Arnaout, NEP',
  'Stephanie Smooke Praw, END',
] as const

const SelectChevron = () => (
  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M4.5 6.75L9 11.25L13.5 6.75"
        stroke="#0D0D0D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
)

type FormState = {
  fullName: string
  email: string
  phoneNumber: string
  department: string
  doctor: string
  appointmentDate: string
  preferredTime: string
  note: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phoneNumber: '',
  department: '',
  doctor: '',
  appointmentDate: '',
  preferredTime: '',
  note: '',
}

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.fullName.trim()) errors.fullName = 'Full name is required'
  if (!values.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email'
  }
  if (!values.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required'
  else if (!/^[\d\s\-+()]+$/.test(values.phoneNumber)) {
    errors.phoneNumber = 'Invalid phone number format'
  }
  if (!values.department) errors.department = 'Please select a department'
  if (!values.doctor) errors.doctor = 'Please select a doctor'
  if (!values.appointmentDate) errors.appointmentDate = 'Date is required'
  if (!values.preferredTime) errors.preferredTime = 'Preferred time is required'
  return errors
}

function ContactForm() {
  const [form, setForm] = useState<FormState>(initialFormState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [message, setMessage] = useState<{ text: string; success: boolean } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (message?.success) {
      const timer = setTimeout(() => setMessage(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [message?.success])

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    setMessage(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    const nextErrors = validateForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setMessage({
        text: 'Email service is not configured. Please add EmailJS environment variables.',
        success: false,
      })
      return
    }

    setIsSubmitting(true)
    try {
      const templateParams = {
        fullName: form.fullName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        department: form.department,
        doctor: form.doctor,
        appointmentDate: form.appointmentDate,
        preferredTime: form.preferredTime,
        note: form.note || '(No note)',
      }
      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      setMessage({
        text: 'Your consultation slot has been requested. We will confirm shortly.',
        success: true,
      })
      setForm(initialFormState)
      setErrors({})
    } catch (err) {
      console.error('EmailJS error:', err)
      setMessage({
        text: err instanceof Error ? err.message : 'Failed to send. Please try again later.',
        success: false,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="" data-sttr-card>
      <div className="bg-text-primary p-8 rounded-3xl md:rounded-[40px] shadow-sm max-w-2xl w-full">
        <h3 className="font-bold text-[32px]">Book Your Consultation Slot</h3>
        <p className="pt-2 text-base sm:text-lg">
          Fill out the form below to secure your preferred consultation time, and a Specialist will confirm the details with you shortly.
        </p>

        <form
          id="demoForm"
          noValidate
          onSubmit={handleSubmit}
          className="pt-10.5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              id="fullName"
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              required
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              error={errors.fullName}
            />
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              error={errors.email}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5">
            <Input
              id="phoneNumber"
              label="Phone Number"
              type="tel"
              placeholder="Enter your number"
              required
              value={form.phoneNumber}
              onChange={(e) => updateField('phoneNumber', e.target.value)}
              error={errors.phoneNumber}
            />
            <div>
              <label
                htmlFor="department"
                className="block text-base font-semibold text-title pb-2.5"
              >
                Select Department
              </label>
              <div className="relative">
                <select
                  id="department"
                  required
                  value={form.department}
                  onChange={(e) => updateField('department', e.target.value)}
                  className="w-full p-4 pr-12 rounded-xl md:rounded-2xl border-2 border-transparent outline-none appearance-none bg-white cursor-pointer transition-colors"
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
              {errors.department && (
                <span className="text-sm text-red-500 mt-1 block">{errors.department}</span>
              )}
            </div>
          </div>

          <div className="pt-5">
            <label
              htmlFor="doctor"
              className="block text-base font-semibold text-title pb-2.5"
            >
              Select Doctor
            </label>
            <div className="relative">
              <select
                id="doctor"
                required
                value={form.doctor}
                onChange={(e) => updateField('doctor', e.target.value)}
                className="w-full p-4 pr-12 rounded-xl md:rounded-2xl border-2 border-transparent outline-none appearance-none bg-white cursor-pointer transition-colors"
              >
                <option value="">Select Doctor</option>
                {DOCTORS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
            {errors.doctor && (
              <span className="text-sm text-red-500 mt-1 block">{errors.doctor}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5">
            <Input
              id="appointmentDate"
              label="Date"
              type="date"
              required
              value={form.appointmentDate}
              onChange={(e) => updateField('appointmentDate', e.target.value)}
              error={errors.appointmentDate}
            />
            <Input
              id="preferredTime"
              label="Preferred Time"
              type="time"
              required
              value={form.preferredTime}
              onChange={(e) => updateField('preferredTime', e.target.value)}
              error={errors.preferredTime}
            />
          </div>

          <div className="pt-5">
            <TextArea
              id="note"
              label="Your Note"
              placeholder="Write your notes"
              rows={4}
              value={form.note}
              onChange={(e) => updateField('note', e.target.value)}
              error={errors.note}
            />
          </div>

          {message && (
            <div
              className={`mt-3 text-center text-sm transition-opacity duration-300 ${
                message.success ? 'text-green-600' : 'text-red-500'
              }`}
              role="status"
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/85 disabled:opacity-70 text-white font-bold py-4 rounded-full transition duration-300 mt-4"
          >
            <span className="btn-text">
              {isSubmitting ? 'Submitting…' : 'Confirm Appointment'}
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
