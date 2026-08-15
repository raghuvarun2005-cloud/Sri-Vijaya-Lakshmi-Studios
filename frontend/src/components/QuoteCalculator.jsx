import React, { useState, useEffect } from 'react';
import { Calculator, Check, ArrowRight, Star } from 'lucide-react';

export default function QuoteCalculator({ onSelectPackageQuote }) {
  const [packagesData, setPackagesData] = useState({ packages: [], addOns: [] });
  const [loading, setLoading] = useState(true);

  // Custom Quote State
  const [serviceType, setServiceType] = useState('Combined');
  const [hours, setHours] = useState(6);
  const [selectedAddOns, setSelectedAddOns] = useState(['drone']);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch('/api/packages');
      const data = await res.json();
      setPackagesData(data);
    } catch (err) {
      console.error('Failed to load packages', err);
    } finally {
      setLoading(false);
    }
  };

  // Base hourly rates in INR (₹)
  const hourlyRate = serviceType === 'Photography' ? 4500 : serviceType === 'Videography' ? 6500 : 9500;
  const basePrice = hours * hourlyRate;

  // Calculate add-on total
  const addOnsTotal = selectedAddOns.reduce((sum, addOnId) => {
    const item = packagesData.addOns?.find(a => a.id === addOnId);
    return sum + (item ? item.price : 0);
  }, 0);

  const calculatedTotal = basePrice + addOnsTotal;

  const toggleAddOn = (id) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter(a => a !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  const formatINR = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN');
  };

  return (
    <section id="calculator" className="section-padding">
      <div className="container">
        <div className="section-header">
          <span className="tag">Transparent Pricing</span>
          <h2>Investment & Packages</h2>
          <p>Choose a curated studio package or build a custom quote with our real-time price calculator in Indian Rupees (₹).</p>
        </div>

        {/* Packages Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {packagesData.packages?.map(pkg => (
            <div 
              key={pkg.id}
              className="glass-card"
              style={{
                padding: '2rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderColor: pkg.popular ? 'var(--accent-gold)' : 'var(--border-subtle)',
                boxShadow: pkg.popular ? '0 0 35px rgba(212, 175, 55, 0.2)' : 'none'
              }}
            >
              {pkg.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-14px',
                  right: '24px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)',
                  color: '#0b0d12',
                  padding: '0.25rem 0.85rem',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Star size={12} fill="#0b0d12" /> Most Popular
                </div>
              )}

              <div>
                <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>{pkg.category}</span>
                <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.25rem' }}>{pkg.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1.5rem' }}>{pkg.tagline}</p>

                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>
                    {formatINR(pkg.price)}
                  </span>
                  <span style={{ color: '#64748b', fontSize: '0.9rem' }}>/ {pkg.hours} Hours Coverage</span>
                </div>

                <div style={{ marginBottom: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#cbd5e1', marginBottom: '0.75rem' }}>
                    Includes & Deliverables:
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#94a3b8' }}>
                        <Check size={16} color="#d4af37" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button 
                onClick={() => onSelectPackageQuote(pkg.name, pkg.price, pkg.id)}
                className={pkg.popular ? "btn btn-primary" : "btn btn-outline"} 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Select Package
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Custom Quote Estimator */}
        <div className="glass-card" style={{ padding: '2.5rem', borderColor: 'var(--border-glow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Calculator size={28} color="#d4af37" />
            <div>
              <h3 style={{ fontSize: '1.6rem', color: '#fff' }}>Interactive Custom Quote Estimator</h3>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Configure shoot parameters and add-ons for instant dynamic pricing in INR (₹).</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Controls Left */}
            <div>
              {/* Service Type Selection */}
              <div className="form-group">
                <label>1. Select Coverage Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {['Photography', 'Videography', 'Combined'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setServiceType(type)}
                      style={{
                        padding: '0.75rem 0.5rem',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        border: '1px solid',
                        borderColor: serviceType === type ? '#d4af37' : 'rgba(255,255,255,0.1)',
                        background: serviceType === type ? 'rgba(212, 175, 55, 0.15)' : 'rgba(11, 13, 18, 0.6)',
                        color: serviceType === type ? '#d4af37' : '#94a3b8',
                        cursor: 'pointer'
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours Slider */}
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label>2. Coverage Duration</label>
                  <span style={{ color: '#d4af37', fontWeight: 700 }}>{hours} Hours</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="14" 
                  step="1" 
                  value={hours} 
                  onChange={(e) => setHours(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#d4af37', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
                  <span>2 Hours (Mini)</span>
                  <span>8 Hours (Full Day)</span>
                  <span>14 Hours (Marathon)</span>
                </div>
              </div>

              {/* Add-on Checkboxes */}
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label>3. Premium Add-ons</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {packagesData.addOns?.map(item => (
                    <label 
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.65rem 1rem',
                        borderRadius: '8px',
                        background: selectedAddOns.includes(item.id) ? 'rgba(212, 175, 55, 0.1)' : 'rgba(11, 13, 18, 0.5)',
                        border: '1px solid',
                        borderColor: selectedAddOns.includes(item.id) ? 'var(--border-glow)' : 'rgba(255,255,255,0.06)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <input 
                          type="checkbox" 
                          checked={selectedAddOns.includes(item.id)}
                          onChange={() => toggleAddOn(item.id)}
                          style={{ accentColor: '#d4af37', width: '16px', height: '16px' }}
                        />
                        <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>{item.name}</span>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#d4af37' }}>+{formatINR(item.price)}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculated Result Card Right */}
            <div style={{
              background: 'rgba(11, 13, 18, 0.9)',
              border: '1px solid var(--border-glow)',
              borderRadius: '16px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: '0.5rem' }}>
                  Estimated Quote Summary
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{serviceType} Service ({hours} hrs)</span>
                    <strong style={{ color: '#fff' }}>{formatINR(basePrice)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Selected Add-ons ({selectedAddOns.length})</span>
                    <strong style={{ color: '#fff' }}>+{formatINR(addOnsTotal)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
                    <span>Taxes & Color Grading</span>
                    <span>Included</span>
                  </div>
                </div>

                <div style={{
                  padding: '1.25rem',
                  background: 'rgba(212, 175, 55, 0.08)',
                  borderRadius: '12px',
                  border: '1px dashed var(--border-glow)',
                  textAlign: 'center',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Estimated Total Investment
                  </div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>
                    {formatINR(calculatedTotal)}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onSelectPackageQuote(`Custom ${serviceType} Quote (${hours} hrs)`, calculatedTotal, 'custom')}
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
              >
                Book This Quote Now
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
