import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { useState, useEffect, type FormEvent, type DragEvent } from 'react';
import { Upload, HelpCircle, Check, MapPin, Phone, Users, Shield } from 'lucide-react';

interface RegistrationProps {
  currency: 'USD' | 'INR';
}

export default function Registration({ currency }: RegistrationProps) {
  const [activeTier, setActiveTier] = useState<'tier1' | 'tier2' | 'tier3'>('tier1');
  const [seekerCount, setSeekerCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [gotra, setGotra] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');

  // Auto-select tier from URL Hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#register-tier1') setActiveTier('tier1');
      else if (hash === '#register-tier2') setActiveTier('tier2');
      else if (hash === '#register-tier3') setActiveTier('tier3');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check on initial mount
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const TIER_PRICES = {
    tier1: { USD: 11, INR: 899 },
    tier2: { USD: 51, INR: 4200 },
    tier3: { USD: 151, INR: 12500 },
  };

  const getTierDetails = () => {
    switch (activeTier) {
      case 'tier1':
        return {
          title: 'The Global Pull',
          deliverable: 'A WhatsApp video of the massive crowd pulling the chariot, plus vocal Gotra chanting.',
          requiresPhoto: false,
          requiresShipping: false,
        };
      case 'tier2':
        return {
          title: 'The Sacred Touch',
          deliverable: 'Your printed photo physically pressed to the Nandighosa coir rope, documented in a custom 15s HD video.',
          requiresPhoto: true,
          requiresShipping: false,
        };
      case 'tier3':
        return {
          title: 'The Heritage Artifact',
          deliverable: 'A physical, verified 2-inch cut of the sacred chariot rope in an acrylic case + the custom photo touch and video.',
          requiresPhoto: true,
          requiresShipping: true,
        };
    }
  };

  const tierDetails = getTierDetails();
  const basePrice = TIER_PRICES[activeTier][currency];
  const totalPrice = basePrice * seekerCount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const formattedTotal = currency === 'USD' ? `$${totalPrice}` : `₹${totalPrice.toLocaleString('en-IN')}`;
      alert(
        `Haribol! Proceeding to Payment Gateway...\n\nSeva Option: ${tierDetails.title}\nSeekers Count: ${seekerCount}\nTotal Contribution: ${formattedTotal}\n\nOur head priest will perform the sacred Sankalpa on 16th July 2026.`
      );
    }, 1500);
  };

  // Drag and drop photo upload handlers
  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedPhoto(e.dataTransfer.files[0]);
    }
  };

  const handlePhotoSelect = (e: any) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedPhoto(e.target.files[0]);
    }
  };

  return (
    <section id="participate" className="bg-cream py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeader 
          label="Sacred Reservation"
          title="Offer Your Seva for July 16, 2026"
          hindiTitle="संकल्प एवं पंजीकरण"
          odiaTitle="ଶ୍ରୀ ଜଗନ୍ନାଥ ସେବା ପଞ୍ଜୀକରଣ"
        />

        <div className="bg-offwhite border-2 border-gold/20 p-6 md:p-12 mt-16 shadow-lg relative overflow-hidden">
          {/* Subtle spiritual background motifs */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-maroon/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* 1. SELECT TIER IN FORM */}
            <div className="mb-10">
              <label className="block text-[0.7rem] tracking-[0.25em] uppercase text-text-muted font-bold mb-4">
                1. Select Seva Tier
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { id: 'tier1', title: 'The Global Pull', badge: 'Tier 1' },
                  { id: 'tier2', title: 'The Sacred Touch', badge: 'Tier 2' },
                  { id: 'tier3', title: 'The Heritage Artifact', badge: 'Best Seva' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTier(t.id as any);
                    }}
                    className={`p-4 border text-center transition-all duration-300 relative rounded-sm flex flex-col justify-center items-center ${
                      activeTier === t.id
                        ? 'border-gold bg-gold/5 text-maroon-deep ring-2 ring-gold/20'
                        : 'border-maroon/10 bg-cream/30 text-text-mid hover:bg-cream/70'
                    }`}
                  >
                    <span className="text-[0.6rem] uppercase tracking-wider font-bold opacity-60 mb-1">{t.badge}</span>
                    <span className="font-display font-bold text-sm tracking-wide">{t.title}</span>
                    <span className="text-xs text-gold font-bold mt-1.5">
                      {currency === 'USD' 
                        ? `$${TIER_PRICES[t.id as 'tier1' | 'tier2' | 'tier3'][currency]}` 
                        : `₹${TIER_PRICES[t.id as 'tier1' | 'tier2' | 'tier3'][currency].toLocaleString('en-IN')}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. SEEKERS QUANTITY */}
            <div className="mb-10 bg-gold/5 border border-gold/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-maroon mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-maroon-deep text-sm tracking-wider uppercase">Sponsoring for Multiple People?</h4>
                  <p className="text-xs text-text-mid italic mt-0.5">We will perform separate Sankalpa and chanting for each devotee.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 self-center sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSeekerCount(Math.max(1, seekerCount - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-maroon/20 text-maroon hover:bg-maroon hover:text-white transition-all rounded-full"
                >
                  -
                </button>
                <span className="font-display text-2xl font-bold text-maroon-deep min-w-[24px] text-center">{seekerCount}</span>
                <button
                  type="button"
                  onClick={() => setSeekerCount(seekerCount + 1)}
                  className="w-10 h-10 flex items-center justify-center border border-maroon/20 text-maroon hover:bg-maroon hover:text-white transition-all rounded-full"
                >
                  +
                </button>
              </div>
            </div>

            <div className="bg-cream-dark/40 border-l-4 border-gold p-4 mb-8 text-[0.9rem] text-text-mid italic leading-relaxed">
              <span className="font-bold text-maroon-deep uppercase text-[0.7rem] block tracking-wider mb-1">Active Deliverable</span>
              {tierDetails.deliverable} {seekerCount > 1 && `This will be processed individually for each of the ${seekerCount} sponsored devotees.`}
            </div>

            {/* REGISTRATION FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  label={seekerCount > 1 ? "Full Names of All Devotees (Comma separated)" : "Devotee Full Name"}
                  placeholder={seekerCount > 1 ? "e.g., Sriman Chaitanya, Bhakta David, Bhaktin Lisa" : "For the sacred Sankalpa chanting"}
                  required
                  value={fullName}
                  onChange={(e: any) => setFullName(e.target.value)}
                />

                <FormField
                  label="Family Gotra (Optional)"
                  placeholder="e.g., Achyuta, Kashyapa, or leave blank"
                  value={gotra}
                  onChange={(e: any) => setGotra(e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  label="Email Address"
                  type="email"
                  placeholder="Where to send coordination info & updates"
                  required
                  value={email}
                  onChange={(e: any) => setEmail(e.target.value)}
                />

                <FormField
                  label="WhatsApp Number (with country code)"
                  type="tel"
                  placeholder="e.g., +1 555 0199 or +91 98765 43210"
                  required
                  value={whatsapp}
                  onChange={(e: any) => setWhatsapp(e.target.value)}
                />
              </div>

              {/* DYNAMIC PHOTO UPLOAD FOR TIERS 2 & 3 */}
              {tierDetails.requiresPhoto && (
                <div className="space-y-2">
                  <label className="block text-[0.8rem] tracking-widest uppercase text-text-muted mb-1.5 font-bold">
                    Devotee Photo (Required for Chariot Touch)
                  </label>
                  <p className="text-xs text-text-muted italic mb-2">
                    Submit the photo(s) of the devotee(s). Our sevak will carry physical color-printed copies of these photos to the chariot on 16th July 2026.
                  </p>
                  
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`w-full border-2 border-dashed p-8 rounded-sm text-center transition-all duration-300 flex flex-col items-center justify-center ${
                      dragActive ? 'border-gold bg-gold/5' : 'border-maroon/20 hover:border-gold/50'
                    }`}
                  >
                    <Upload className="w-10 h-10 text-gold mb-3" />
                    {uploadedPhoto ? (
                      <div>
                        <p className="text-sm font-bold text-maroon-deep flex items-center gap-2 justify-center">
                          <Check className="w-4 h-4 text-green-600" />
                          Photo successfully selected:
                        </p>
                        <p className="text-xs text-text-muted font-mono mt-1">{uploadedPhoto.name} ({Math.round(uploadedPhoto.size / 1024)} KB)</p>
                        <button
                          type="button"
                          onClick={() => setUploadedPhoto(null)}
                          className="text-xs text-red-600 underline mt-2 hover:text-red-800"
                        >
                          Change Photo
                        </button>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-text-dark font-medium">
                          Drag and drop your photo here, or{' '}
                          <label className="text-gold hover:text-maroon underline cursor-pointer font-bold">
                            browse computer
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoSelect}
                              className="hidden"
                              required
                            />
                          </label>
                        </p>
                        <p className="text-xs text-text-muted mt-1 font-mono">Supports JPG, PNG, WEBP (Max 10MB)</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* DYNAMIC PHYSICAL SHIPPING ADDRESS FOR TIER 3 */}
              {tierDetails.requiresShipping && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 border border-gold/30 bg-gold/5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                    <MapPin className="w-12 h-12 text-gold" />
                  </div>
                  <h4 className="font-display font-bold text-maroon-deep text-sm tracking-wider uppercase mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-maroon" /> Global Shipping Address
                  </h4>
                  <FormField
                    label="Complete Dispatch Address (Include Country, State, Zip/Postal Code)"
                    isTextArea
                    required
                    placeholder="Provide your complete shipping address. The sacred 2-inch cut of the Nandighosa coir rope will be sent here in a custom museum-grade display box."
                    value={address}
                    onChange={(e: any) => setAddress(e.target.value)}
                  />
                </motion.div>
              )}

              {/* SUM OVERVIEW AND PAY BUTTON */}
              <div className="pt-6 border-t border-gold/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-xs tracking-widest uppercase text-text-muted font-bold block mb-1">
                    Grand Total Devotional Contribution
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-maroon-deep">
                      {currency === 'USD' ? `$${totalPrice}` : `₹${totalPrice.toLocaleString('en-IN')}`}
                    </span>
                    <span className="text-xs text-text-muted italic font-medium">
                      ({seekerCount} x {currency === 'USD' ? `$${basePrice}` : `₹${basePrice.toLocaleString('en-IN')}`})
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-maroon text-gold-pale px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-maroon-deep transition-all duration-300 shadow-xl shadow-maroon/10 min-w-[260px] rounded-xs disabled:opacity-50"
                >
                  {loading ? 'Initiating Gateway...' : 'Confirm Seva & Proceed →'}
                </button>
              </div>
            </form>

            <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-maroon/5 text-xs text-text-muted">
              <span className="flex items-center gap-1.5 font-semibold">
                <Shield className="w-3.5 h-3.5 text-gold" /> Secure Devotional Ingress
              </span>
              <span>•</span>
              <span>Official Sevak Proxy Service</span>
              <span>•</span>
              <span>July 16, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({ label, placeholder, type = 'text', isTextArea = false, required = false, value, onChange }: any) {
  return (
    <div className="flex-1">
      <label className="block text-[0.75rem] tracking-widest uppercase text-text-muted mb-1.5 font-bold">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {isTextArea ? (
        <textarea
          required={required}
          value={value}
          onChange={onChange}
          className="w-full bg-cream border border-maroon/20 p-3 font-sans text-text-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all min-h-[100px] resize-none text-[0.95rem] rounded-xs"
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          required={required}
          value={value}
          onChange={onChange}
          className="w-full bg-cream border border-maroon/20 p-3 font-sans text-text-dark focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-[0.95rem] rounded-xs"
          placeholder={placeholder}
        />
      )}
    </div>
  );
}
