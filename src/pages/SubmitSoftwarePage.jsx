import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ImagePlus,
  Plus,
  Send,
  Shield,
  Upload,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const PRICING_MODELS = ['Free', 'Freemium', 'Paid', 'Open Source'];
const PLATFORMS = ['Web', 'Windows', 'Mac', 'Linux', 'iOS', 'Android'];

export default function SubmitSoftwarePage() {
  const { categories, submitSoftware, addToast } = useApp();

  const [name, setName] = useState('');
  const [vendor, setVendor] = useState('');
  const [officialUrl, setOfficialUrl] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'ai-tools');
  const [shortDescription, setShortDescription] = useState('');
  const [detailedDescription, setDetailedDescription] = useState('');
  const [pricingModel, setPricingModel] = useState('Freemium');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['Web']);
  const [featuresText, setFeaturesText] = useState('');
  const [logoDataUrl, setLogoDataUrl] = useState(null);
  const [logoFileName, setLogoFileName] = useState('');
  const [screenshots, setScreenshots] = useState([]);
  const [submittedItem, setSubmittedItem] = useState(null);

  const togglePlatform = (plat) => {
    setSelectedPlatforms((prev) =>
      prev.includes(plat) ? prev.filter((p) => p !== plat) : [...prev, plat]
    );
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setLogoDataUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleScreenshotsUpload = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setScreenshots((prev) => [...prev.slice(0, 3), reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    if (selectedPlatforms.length === 0) {
      addToast('Please select at least one supported platform', 'warning');
      return;
    }

    const catObj = categories.find((c) => c.id === categoryId);
    const keyFeatures = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const created = submitSoftware({
      name: name.trim(),
      vendor: vendor.trim() || 'Independent Publisher',
      officialUrl: officialUrl.trim(),
      category: catObj?.name || 'AI Tools',
      categoryId,
      shortDescription: shortDescription.trim(),
      detailedDescription: detailedDescription.trim(),
      pricingModel,
      platforms: selectedPlatforms,
      keyFeatures: keyFeatures.length ? keyFeatures : ['Core productivity toolkit'],
      logoDataUrl,
      screenshots,
      submittedBy: 'creator@toolverse.demo',
    });

    setSubmittedItem(created);
  };

  const resetForm = () => {
    setName('');
    setVendor('');
    setOfficialUrl('');
    setShortDescription('');
    setDetailedDescription('');
    setFeaturesText('');
    setLogoDataUrl(null);
    setLogoFileName('');
    setScreenshots([]);
    setSelectedPlatforms(['Web']);
    setSubmittedItem(null);
  };

  if (submittedItem) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="p-8 sm:p-10 rounded-3xl border border-token surface-elevated text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 size={32} />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
              Submission Received (Demo Queue)
            </span>
            <h1 className="font-display text-3xl font-extrabold text-ink">
              {submittedItem.name} is queued for review
            </h1>
            <p className="text-sm text-muted-ink max-w-md mx-auto">
              Your software submission has been stored in local demo state. You can inspect or approve it right now inside the Admin Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold"
            >
              <Shield size={16} />
              Approve in Admin Dashboard
            </Link>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-token surface-secondary text-sm font-semibold text-ink hover:border-[#f97316] cursor-pointer"
            >
              <Plus size={16} />
              Submit Another Software
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
          Maker & Publisher Portal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
          Submit Software to ToolVerse
        </h1>
        <p className="text-sm sm:text-base text-muted-ink">
          Share a real product with the ToolVerse community. Submitted items appear in the Admin Dashboard review queue.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 sm:p-8 rounded-3xl border border-token surface-elevated shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="tv-field">
            <label htmlFor="sub-name" className="block text-xs font-semibold text-ink mb-1.5">
              Software Name *
            </label>
            <input
              id="sub-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Raycast"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Please enter the software name.</div>
          </div>

          <div className="tv-field">
            <label htmlFor="sub-vendor" className="block text-xs font-semibold text-ink mb-1.5">
              Company / Publisher
            </label>
            <input
              id="sub-vendor"
              type="text"
              value={vendor}
              onChange={(e) => setVendor(e.target.value)}
              placeholder="e.g. Raycast Ltd."
              className="w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="tv-field">
            <label htmlFor="sub-url" className="block text-xs font-semibold text-ink mb-1.5">
              Official Website URL *
            </label>
            <input
              id="sub-url"
              type="url"
              required
              value={officialUrl}
              onChange={(e) => setOfficialUrl(e.target.value)}
              placeholder="https://example.com"
              className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            />
            <div className="tv-field-error">Enter a valid URL starting with https:// or http://.</div>
          </div>

          <div>
            <label htmlFor="sub-cat" className="block text-xs font-semibold text-ink mb-1.5">
              Category *
            </label>
            <select
              id="sub-cat"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="tv-field">
          <label htmlFor="sub-short" className="block text-xs font-semibold text-ink mb-1.5">
            Short Description *
          </label>
          <input
            id="sub-short"
            type="text"
            required
            minLength={15}
            maxLength={160}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Concise one-line summary shown on directory cards (15-160 chars)"
            className="tv-input w-full h-11 px-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
          />
          <div className="tv-field-error">Short description must be at least 15 characters.</div>
        </div>

        <div className="tv-field">
          <label htmlFor="sub-detail" className="block text-xs font-semibold text-ink mb-1.5">
            Detailed Description *
          </label>
          <textarea
            id="sub-detail"
            required
            minLength={30}
            rows={4}
            value={detailedDescription}
            onChange={(e) => setDetailedDescription(e.target.value)}
            placeholder="Explain core capabilities, target audience, and how teams use it..."
            className="tv-input w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
          />
          <div className="tv-field-error">Detailed description must be at least 30 characters.</div>
        </div>

        {/* Media Uploads */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink">Logo Upload (PNG, SVG, JPG)</span>
            <label className="flex items-center gap-3 p-4 rounded-2xl border border-dashed border-token surface-secondary hover:border-[#f97316] cursor-pointer transition-colors">
              {logoDataUrl ? (
                <img src={logoDataUrl} alt="Logo preview" className="w-11 h-11 rounded-xl object-cover" />
              ) : (
                <div className="w-11 h-11 rounded-xl surface-elevated border border-token flex items-center justify-center text-[#f97316]">
                  <Upload size={18} />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-ink truncate">
                  {logoFileName || 'Choose logo image'}
                </div>
                <div className="text-[11px] text-muted-ink">Square icon recommended</div>
              </div>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="sr-only" />
            </label>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink">
              Screenshots Upload (up to 4)
            </span>
            <label className="flex items-center gap-3 p-4 rounded-2xl border border-dashed border-token surface-secondary hover:border-[#f97316] cursor-pointer transition-colors">
              <div className="w-11 h-11 rounded-xl surface-elevated border border-token flex items-center justify-center text-[#f97316]">
                <ImagePlus size={18} />
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">
                  {screenshots.length > 0
                    ? `${screenshots.length} screenshot(s) attached`
                    : 'Upload product screenshots'}
                </div>
                <div className="text-[11px] text-muted-ink">16:9 PNG or JPG</div>
              </div>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleScreenshotsUpload}
                className="sr-only"
              />
            </label>
            {screenshots.length > 0 && (
              <div className="flex gap-2 pt-1">
                {screenshots.map((src, idx) => (
                  <div key={idx} className="relative w-16 h-10 rounded-lg overflow-hidden border border-token">
                    <img src={src} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setScreenshots((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Remove screenshot"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing & Platforms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          <div>
            <span className="block text-xs font-semibold text-ink mb-2">Pricing Model *</span>
            <div className="grid grid-cols-2 gap-2">
              {PRICING_MODELS.map((model) => (
                <button
                  key={model}
                  type="button"
                  onClick={() => setPricingModel(model)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    pricingModel === model
                      ? 'border-[#f97316] bg-[#f97316] text-white'
                      : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                  }`}
                >
                  {model}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-ink mb-2">
              Supported Platforms *
            </span>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((plat) => {
                const active = selectedPlatforms.includes(plat);
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => togglePlatform(plat)}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#171717] dark:border-white bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                        : 'border-token surface-secondary text-ink hover:border-[#f97316]'
                    }`}
                  >
                    {plat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="sub-features" className="block text-xs font-semibold text-ink mb-1.5">
            Key Features (one per line)
          </label>
          <textarea
            id="sub-features"
            rows={3}
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
            placeholder={'Real-time multiplayer collaboration\nAPI & webhook integrations\nOffline desktop sync'}
            className="w-full p-3.5 rounded-xl border border-token surface-secondary text-sm text-ink focus:outline-none focus:border-[#f97316]"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-token">
          <p className="text-xs text-muted-ink">
            Demo note: submissions persist in browser localStorage and can be approved in Admin.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
          >
            <Send size={15} />
            Submit for Review
          </button>
        </div>
      </form>
    </div>
  );
}
