'use client'

import { useState, FormEvent } from 'react'

export default function MessageSubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // TODO: Replace this URL with your actual Google Form submission URL
  // To get the form URL:
  // 1. Create a Google Form
  // 2. Click "Send" button
  // 3. Click the link icon to get the form URL
  // 4. Replace the URL below with your form's action URL
  // Example: https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse
  const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse'
  
  // TODO: Replace these with your actual Google Form field entry IDs
  // To find entry IDs:
  // 1. Open your Google Form in edit mode
  // 2. Right-click on the form field and inspect element
  // 3. Look for "name" attribute like "entry.123456789"
  // 4. Replace the entry IDs below
  const ENTRY_IDS = {
    message: 'entry.123456789', // Replace with your message field entry ID
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    const formData = new FormData(e.currentTarget)
    const message = formData.get('message') as string

    if (!message.trim()) {
      setSubmitStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      // Create form data for Google Forms
      const googleFormData = new FormData()
      googleFormData.append(ENTRY_IDS.message, message)

      // Submit to Google Form
      const response = await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors', // Google Forms doesn't allow CORS, so we use no-cors mode
        body: googleFormData,
      })

      // With no-cors mode, we can't check the response, so we assume success
      setSubmitStatus('success')
      e.currentTarget.reset()
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
        Send an Anonymous Message
      </h2>
      <p className="text-gray-600 text-sm md:text-base mb-6">
        Have a question or feedback? Send us an anonymous message and we'll get back to you.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-transparent outline-none transition-all resize-none text-gray-900 placeholder-gray-400"
            placeholder="Type your message here..."
            disabled={isSubmitting}
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gray-800 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Message'}
        </button>
      </form>

      {submitStatus === 'success' && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-sm">
          ✓ Message submitted successfully! Thank you for your feedback.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm">
          ✗ There was an error submitting your message. Please try again.
        </div>
      )}
    </div>
  )
}

