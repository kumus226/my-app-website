'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const COUNTRIES = [
  { code: 'US', dial: '+1',   flag: '🇺🇸', name: 'United States',  placeholder: '234 567 8900' },
  { code: 'CA', dial: '+1',   flag: '🇨🇦', name: 'Canada',          placeholder: '234 567 8900' },
  { code: 'GB', dial: '+44',  flag: '🇬🇧', name: 'United Kingdom',  placeholder: '7700 900000' },
  { code: 'AU', dial: '+61',  flag: '🇦🇺', name: 'Australia',       placeholder: '400 000 000' },
  { code: 'CN', dial: '+86',  flag: '🇨🇳', name: 'China',           placeholder: '138 0000 0000' },
  { code: 'JP', dial: '+81',  flag: '🇯🇵', name: 'Japan',           placeholder: '90 0000 0000' },
  { code: 'KR', dial: '+82',  flag: '🇰🇷', name: 'South Korea',     placeholder: '10 0000 0000' },
  { code: 'SG', dial: '+65',  flag: '🇸🇬', name: 'Singapore',       placeholder: '9000 0000' },
  { code: 'MY', dial: '+60',  flag: '🇲🇾', name: 'Malaysia',        placeholder: '12 000 0000' },
  { code: 'TW', dial: '+886', flag: '🇹🇼', name: 'Taiwan',          placeholder: '912 000 000' },
  { code: 'HK', dial: '+852', flag: '🇭🇰', name: 'Hong Kong',       placeholder: '9000 0000' },
  { code: 'IN', dial: '+91',  flag: '🇮🇳', name: 'India',           placeholder: '98765 43210' },
  { code: 'DE', dial: '+49',  flag: '🇩🇪', name: 'Germany',         placeholder: '151 00000000' },
  { code: 'FR', dial: '+33',  flag: '🇫🇷', name: 'France',          placeholder: '6 00 00 00 00' },
  { code: 'IT', dial: '+39',  flag: '🇮🇹', name: 'Italy',           placeholder: '320 000 0000' },
  { code: 'ES', dial: '+34',  flag: '🇪🇸', name: 'Spain',           placeholder: '612 000 000' },
  { code: 'BR', dial: '+55',  flag: '🇧🇷', name: 'Brazil',          placeholder: '11 91234 5678' },
  { code: 'MX', dial: '+52',  flag: '🇲🇽', name: 'Mexico',          placeholder: '55 1234 5678' },
  { code: 'ID', dial: '+62',  flag: '🇮🇩', name: 'Indonesia',       placeholder: '812 0000 0000' },
  { code: 'TH', dial: '+66',  flag: '🇹🇭', name: 'Thailand',        placeholder: '81 000 0000' },
  { code: 'VN', dial: '+84',  flag: '🇻🇳', name: 'Vietnam',         placeholder: '90 000 0000' },
  { code: 'PH', dial: '+63',  flag: '🇵🇭', name: 'Philippines',     placeholder: '917 000 0000' },
  { code: 'NL', dial: '+31',  flag: '🇳🇱', name: 'Netherlands',     placeholder: '6 00000000' },
  { code: 'SE', dial: '+46',  flag: '🇸🇪', name: 'Sweden',          placeholder: '70 000 0000' },
  { code: 'AE', dial: '+971', flag: '🇦🇪', name: 'UAE',             placeholder: '50 000 0000' },
  { code: 'SA', dial: '+966', flag: '🇸🇦', name: 'Saudi Arabia',    placeholder: '50 000 0000' },
  { code: 'TR', dial: '+90',  flag: '🇹🇷', name: 'Turkey',          placeholder: '532 000 0000' },
  { code: 'RU', dial: '+7',   flag: '🇷🇺', name: 'Russia',          placeholder: '912 000 0000' },
  { code: 'ZA', dial: '+27',  flag: '🇿🇦', name: 'South Africa',    placeholder: '71 000 0000' },
  { code: 'NZ', dial: '+64',  flag: '🇳🇿', name: 'New Zealand',     placeholder: '21 000 0000' },
]

const features = [
  { title: 'Live Subtitles', desc: 'Real-time captions for every conversation.' },
  { title: 'Voice Rooms',    desc: 'Talk with people worldwide instantly.' },
  { title: 'AI Support',    desc: 'Get corrections while speaking.' },
]

export default function Home() {
  const [country, setCountry]   = useState(COUNTRIES[0])
  const [localNum, setLocalNum] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [done, setDone]         = useState(false)

  const fullPhone = `${country.dial}${localNum.replace(/\s/g, '')}`

  // IP 定位自动选国家
  useEffect(() => {
    fetch('https://ip-api.com/json/?fields=countryCode')
      .then(r => r.json())
      .then(data => {
        const found = COUNTRIES.find(c => c.code === data.countryCode)
        if (found) setCountry(found)
      })
      .catch(() => {})
  }, [])

  const isValidPhone = (val: string) => /^\+?[1-9]\d{6,14}$/.test(val)

  const handleSubmit = async () => {
    if (!localNum.trim())         return setError('Please enter your phone number')
    if (!isValidPhone(fullPhone)) return setError('Please enter a valid phone number')
    setError('')
    setLoading(true)
    try {
      const { error: dbError } = await supabase
        .from('waitlist')
        .insert([{ phone: fullPhone }])

      if (dbError) {
        // 23505 = unique 重复错误
        if (dbError.code === '23505') {
          setError("You're already on the waitlist!")
        } else {
          throw dbError
        }
        return
      }
      setDone(true)
    } catch {
      setError('Something went wrong, please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-black text-white px-6">

      <header className="flex justify-between items-center py-6">
        <h1 className="text-xl font-bold">WigoTalk</h1>
        <nav className="space-x-6 text-sm">
          <a href="#features" className="hover:text-gray-300 transition-colors">Features</a>
          <a href="#download" className="hover:text-gray-300 transition-colors">Download</a>
          <a href="#faq"      className="hover:text-gray-300 transition-colors">FAQ</a>
        </nav>
      </header>

      <section className="text-center mt-20" aria-labelledby="hero-heading">
        <h2 id="hero-heading" className="text-5xl font-bold leading-tight">
          Practice English with strangers —
          <br />
          and never get lost again
        </h2>
        <p className="mt-6 text-gray-400 text-lg">
          Practice languages in real-time voice rooms with AI-powered captions.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3">
          {!done ? (
            <form
              onSubmit={(e) => { e.preventDefault(); handleSubmit() }}
              className="flex flex-col items-center gap-3 w-full"
              noValidate
            >
              <div className="flex gap-3 flex-wrap justify-center items-start">
                <div className="flex flex-col items-start gap-1">
                  <div className="flex rounded-2xl overflow-hidden border border-gray-600 bg-white focus-within:ring-2 focus-within:ring-white">
                    <select
                      value={country.code}
                      onChange={(e) => {
                        const found = COUNTRIES.find(c => c.code === e.target.value)
                        if (found) { setCountry(found); setLocalNum('') }
                      }}
                      className="bg-gray-100 text-black text-sm px-2 py-3 outline-none border-r border-gray-300 cursor-pointer"
                      aria-label="Select country"
                    >
                      {COUNTRIES.map(c => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} ({c.dial})
                        </option>
                      ))}
                    </select>
                    <input
                      id="phone"
                      type="tel"
                      placeholder={country.placeholder}
                      value={localNum}
                      onChange={(e) => { setLocalNum(e.target.value); setError('') }}
                      className="w-44 px-3 py-3 text-black placeholder:text-gray-400 outline-none bg-white"
                    />
                  </div>
                  <p className="text-gray-500 text-xs pl-1">
                    Auto-detected · select dropdown to change
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-2xl bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Saving…' : 'Join Waitlist'}
                </button>
              </div>
              {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
            </form>
          ) : (
            <div className="flex flex-col items-center gap-2 mt-2">
              <div className="text-4xl">🎉</div>
              <p className="text-white font-semibold text-lg">You&apos;re on the waitlist!</p>
              <p className="text-gray-400 text-sm">We&apos;ll notify you the moment WigoTalk launches.</p>
            </div>
          )}
        </div>
      </section>

      <section id="features" className="mt-32 grid md:grid-cols-3 gap-10 text-center">
        {features.map((f) => (
          <div key={f.title}>
            <h3 className="text-xl font-semibold">{f.title}</h3>
            <p className="text-gray-400 mt-2">{f.desc}</p>
          </div>
        ))}
      </section>

      <footer className="mt-32 py-10 text-center text-gray-500 text-sm">
        © 2026 WigoTalk. All rights reserved.
      </footer>

    </main>
  )
}