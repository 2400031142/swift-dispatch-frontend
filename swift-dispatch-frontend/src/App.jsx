import { useState } from 'react'
import axios from 'axios'
import { Package, MapPin, Truck, ArrowRight, ArrowUpRight, Menu, X, Search, CheckCircle2, ShieldCheck, Clock, Route } from 'lucide-react'

const API = 'http://localhost:8080'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [trackId, setTrackId] = useState('')
  const [tracking, setTracking] = useState(null)
  const [trackError, setTrackError] = useState('')
  const [trackLoading, setTrackLoading] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingMessage, setBookingMessage] = useState('')
  const [bookingError, setBookingError] = useState('')
  const [form, setForm] = useState({ trackingNumber: '', senderName: '', receiverName: '', pickupAddress: '', deliveryAddress: '', status: 'BOOKED' })

  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value })


  async function handleTrack(event) {
    event.preventDefault()
    setTrackError('')
    setTracking(null)
    setTrackLoading(true)
    try {
      const response = await axios.get(`${API}/tracking/${encodeURIComponent(trackId)}`)
      setTracking(response.data)
    } catch (error) {
      setTrackError(error.response?.data?.message || 'Could not retrieve tracking details. Check the shipment ID and try again.')
    } finally {
      setTrackLoading(false)
    }
  }

  async function handleBooking(event) {
    event.preventDefault()
    setBookingError('')
    setBookingMessage('')
    setBookingLoading(true)
    try {
      const response = await axios.post(`${API}/shipments`, form)
      setBookingMessage(`Shipment created successfully. Response: ${JSON.stringify(response.data)}`)
      setForm({ trackingNumber: '', senderName: '', receiverName: '', pickupAddress: '', deliveryAddress: '', status: 'BOOKED' })
    } catch (error) {
      setBookingError(error.response?.data?.message || 'Shipment booking failed. Please try again.')
    } finally {
      setBookingLoading(false)
    }
  }

  const closeMenu = () => setMenuOpen(false)


  return (
    <div className="sd-app">
      <header className="sd-header">
        <div className="sd-container sd-nav">
          <a className="sd-brand" href="#home" onClick={closeMenu}>
            <span className="sd-brand-mark"><Package size={21} /></span>
            <span>swift<span className="sd-orange">dispatch</span></span>
          </a>
          <nav className="sd-nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#track">Track shipment</a>
          </nav>
          <button className="sd-button sd-button-primary sd-nav-book" onClick={() => setBookingOpen(true)}>
            Book a shipment <ArrowUpRight size={17} />
          </button>
          <button className="sd-menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="sd-mobile-menu">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#how" onClick={closeMenu}>How it works</a>
            <a href="#track" onClick={closeMenu}>Track shipment</a>
            <button className="sd-button sd-button-primary" onClick={() => { closeMenu(); setBookingOpen(true) }}>Book a shipment <ArrowUpRight size={17} /></button>
          </nav>
        )}
      </header>


      <main>
        <section id="home" className="sd-hero">
          <div className="sd-container sd-hero-grid">
            <div className="sd-hero-copy">
              <div className="sd-eyebrow"><span className="sd-eyebrow-dot" /> DELIVERY, SIMPLIFIED</div>
              <h1>Moving parcels.<br /><span className="sd-orange">Moving possibilities.</span></h1>
              <p className="sd-hero-text">Reliable parcel delivery with a simpler way to send, manage, and track every shipment.</p>
              <div className="sd-hero-actions">
                <button className="sd-button sd-button-primary sd-button-large" onClick={() => setBookingOpen(true)}>Book a shipment <ArrowRight size={18} /></button>
                <a className="sd-button sd-button-secondary sd-button-large" href="#track"><Search size={18} /> Track parcel</a>
              </div>
              <div className="sd-hero-trust"><ShieldCheck size={17} /><span>Simple booking</span><span className="sd-trust-divider" /><Clock size={17} /><span>Shipment updates</span></div>
            </div>
            <div className="sd-hero-visual">
              <div className="sd-orbit sd-orbit-one" />
              <div className="sd-orbit sd-orbit-two" />
              <div className="sd-glow" />
              <div className="sd-package-card">
                <div className="sd-package-top"><span className="sd-package-label">SWIFT DISPATCH</span><span className="sd-package-tag">PARCEL</span></div>
                <div className="sd-package-box"><Package size={86} strokeWidth={1.2} /></div>
                <div className="sd-package-lines"><span /><span /><span /></div>
                <div className="sd-package-bottom"><span>HANDLE WITH CARE</span><Route size={20} /></div>
              </div>
              <div className="sd-float-chip sd-chip-top"><span className="sd-chip-icon"><CheckCircle2 size={18} /></span><div><strong>Shipment booked</strong><small>Ready to move</small></div></div>
              <div className="sd-float-chip sd-chip-bottom"><span className="sd-chip-icon"><MapPin size={18} /></span><div><strong>Track your parcel</strong><small>Stay in the loop</small></div></div>
            </div>
          </div>
          <div className="sd-container sd-hero-bottom"><span>YOUR PARCEL. YOUR PEACE OF MIND.</span><span>01 — SWIFT, SIMPLE, SECURE</span></div>
        </section>


        <section id="services" className="sd-section">
          <div className="sd-container">
            <div className="sd-section-heading sd-heading-split"><div><p className="sd-eyebrow">OUR SERVICES</p><h2>Everything your delivery needs.</h2></div><p className="sd-section-intro">A streamlined experience from the moment you book to the moment your parcel arrives.</p></div>
            <div className="sd-service-grid">
              <article className="sd-service-card"><div className="sd-card-icon"><Package size={25} /></div><span className="sd-card-number">01</span><h3>Parcel Delivery</h3><p>Send packages from one location to another with a simple booking experience.</p><button className="sd-text-link" onClick={() => setBookingOpen(true)}>Book delivery <ArrowRight size={16} /></button></article>
              <article className="sd-service-card"><div className="sd-card-icon"><MapPin size={25} /></div><span className="sd-card-number">02</span><h3>Shipment Tracking</h3><p>Keep track of shipment progress and check the latest available status.</p><a className="sd-text-link" href="#track">Track parcel <ArrowRight size={16} /></a></article>
              <article className="sd-service-card"><div className="sd-card-icon"><Truck size={25} /></div><span className="sd-card-number">03</span><h3>Shipment Management</h3><p>A unified experience for booking and managing your parcel deliveries.</p><button className="sd-text-link" onClick={() => setBookingOpen(true)}>Get started <ArrowRight size={16} /></button></article>
            </div>
          </div>
        </section>


        <section id="how" className="sd-how-section">
          <div className="sd-container"><div className="sd-center-heading"><p className="sd-eyebrow">HOW IT WORKS</p><h2>Three steps. That's it.</h2><p>Sending a parcel shouldn't be complicated.</p></div>
            <div className="sd-steps-grid"><article className="sd-step"><span className="sd-step-number">01</span><div className="sd-step-icon"><Package size={26} /></div><h3>Book your parcel</h3><p>Enter sender, receiver, pickup, and destination details to create your shipment.</p></article><article className="sd-step"><span className="sd-step-number">02</span><div className="sd-step-icon"><Route size={26} /></div><h3>Follow its journey</h3><p>Use your shipment ID to check the latest tracking details and status.</p></article><article className="sd-step"><span className="sd-step-number">03</span><div className="sd-step-icon"><CheckCircle2 size={26} /></div><h3>Delivery complete</h3><p>Stay updated as your parcel moves toward its destination.</p></article></div>
          </div>
        </section>


        <section id="track" className="sd-track-section">
          <div className="sd-container sd-track-layout"><div className="sd-track-copy"><p className="sd-eyebrow">SHIPMENT TRACKING</p><h2>Where's your parcel <span className="sd-orange">headed?</span></h2><p>Enter your shipment ID and find the latest tracking information available.</p><div className="sd-track-points"><span><CheckCircle2 size={17} /> Easy tracking lookup</span><span><CheckCircle2 size={17} /> Latest status and location</span></div></div>
            <div className="sd-track-panel"><form onSubmit={handleTrack}><label htmlFor="trackId">Shipment ID</label><div className="sd-track-input-row"><input id="trackId" value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Enter shipment ID" required /><button className="sd-button sd-button-primary" type="submit" disabled={trackLoading}>{trackLoading ? 'Searching…' : 'Track parcel'} <ArrowRight size={17} /></button></div></form>
              {trackError && <div className="sd-alert sd-alert-error">{trackError}</div>}
              {tracking && <div className="sd-tracking-result"><h3>Tracking result</h3><pre>{JSON.stringify(tracking, null, 2)}</pre></div>}
            </div>
          </div>
        </section>
      </main>


      <footer className="sd-footer"><div className="sd-container sd-footer-main"><a className="sd-brand" href="#home"><span className="sd-brand-mark"><Package size={20} /></span><span>swift<span className="sd-orange">dispatch</span></span></a><p>Parcels in motion. Made simple.</p><a href="#home" className="sd-back-top">BACK TO TOP ↑</a></div><div className="sd-container sd-footer-bottom"><span>© 2026 Swift Dispatch</span><span>DELIVERY, SIMPLIFIED.</span></div></footer>


      {bookingOpen && <div className="sd-modal-backdrop" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) setBookingOpen(false) }}><section className="sd-booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><div className="sd-modal-header"><div><p className="sd-eyebrow">NEW SHIPMENT</p><h2 id="booking-title">Book a parcel</h2></div><button className="sd-close-button" aria-label="Close booking" onClick={() => setBookingOpen(false)}><X size={22} /></button></div><form onSubmit={handleBooking} className="sd-booking-form"><div className="sd-form-grid"><div className="sd-field"><label>Tracking number</label><input name="trackingNumber" value={form.trackingNumber} onChange={updateForm} placeholder="e.g. SWD1005" required /></div><div className="sd-field"><label>Status</label><select name="status" value={form.status} onChange={updateForm}><option value="BOOKED">BOOKED</option><option value="IN_TRANSIT">IN_TRANSIT</option><option value="DELIVERED">DELIVERED</option></select></div><div className="sd-field"><label>Sender name</label><input name="senderName" value={form.senderName} onChange={updateForm} placeholder="Sender's full name" required /></div><div className="sd-field"><label>Receiver name</label><input name="receiverName" value={form.receiverName} onChange={updateForm} placeholder="Receiver's full name" required /></div><div className="sd-field sd-field-full"><label>Pickup address</label><textarea name="pickupAddress" value={form.pickupAddress} onChange={updateForm} placeholder="Full pickup address" rows={2} required /></div><div className="sd-field sd-field-full"><label>Delivery address</label><textarea name="deliveryAddress" value={form.deliveryAddress} onChange={updateForm} placeholder="Full delivery address" rows={2} required /></div></div>{bookingError && <div className="sd-alert sd-alert-error">{bookingError}</div>}{bookingMessage && <div className="sd-alert sd-alert-success">{bookingMessage}</div>}<button className="sd-button sd-button-primary sd-submit-booking" type="submit" disabled={bookingLoading}>{bookingLoading ? 'Creating shipment…' : 'Create shipment'} <ArrowRight size={17} /></button></form></section></div>}
    </div>
  )
}


export default App
