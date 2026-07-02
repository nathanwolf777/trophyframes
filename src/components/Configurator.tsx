"use client";

import { useState, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FramePreview from "@/components/FramePreview";
import {
  FrameConfig,
  FrameType,
  defaultConfig,
  countries,
  flagEmoji,
  PRICE_EUR,
} from "@/data/product";

export default function Configurator() {
  const [config, setConfig] = useState<FrameConfig>(defaultConfig);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FrameConfig>(key: K, value: FrameConfig[K]) {
    setConfig((c) => ({ ...c, [key]: value }));
  }

  function setType(type: FrameType) {
    setConfig((c) => ({ ...c, type }));
  }

  function onCountry(code: string) {
    const c = countries.find((x) => x.code === code);
    setConfig((cfg) => ({
      ...cfg,
      countryCode: code,
      country: c?.name || cfg.country,
    }));
  }

  function onImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError("Image trop lourde (max 3 Mo).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => update("centralImage", reader.result as string);
    reader.readAsDataURL(file);
  }

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Une erreur est survenue.");
        setLoading(false);
      }
    } catch {
      setError("Impossible de contacter le serveur de paiement.");
      setLoading(false);
    }
  }

  const isDuo = config.type === "duo";

  return (
    <div className="pt-24 pb-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Configurateur
          </h1>
          <p className="text-mist mt-3">
            Personnalisez votre cadre. La prévisualisation se met à jour en
            direct.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10">
          {/* LEFT — fields */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-1"
          >
            {/* type switch */}
            <div className="glass rounded-2xl p-1.5 flex mb-6">
              {(["solo", "duo"] as FrameType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className="relative flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors"
                >
                  {config.type === t && (
                    <motion.div
                      layoutId="typePill"
                      className="absolute inset-0 bg-pearl rounded-xl"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      config.type === t ? "text-ink" : "text-mist"
                    }`}
                  >
                    Cadre {t === "solo" ? "Solo" : "Duo"}
                  </span>
                </button>
              ))}
            </div>

            <div className="glass rounded-2xl p-6 space-y-5">
              {/* time */}
              <Field label={isDuo ? "Temps de l'équipe" : "Temps"}>
                <input
                  className="field-input"
                  value={config.time}
                  onChange={(e) => update("time", e.target.value)}
                  placeholder="00:42:18"
                />
              </Field>

              {/* names */}
              <AnimatePresence mode="wait">
                {isDuo ? (
                  <motion.div
                    key="duo"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 gap-5 overflow-hidden"
                  >
                    <Field label="Nom du participant 1">
                      <input
                        className="field-input"
                        value={config.partner1}
                        onChange={(e) => update("partner1", e.target.value)}
                        placeholder="Alex Martin"
                      />
                    </Field>
                    <Field label="Nom du participant 2">
                      <input
                        className="field-input"
                        value={config.partner2}
                        onChange={(e) => update("partner2", e.target.value)}
                        placeholder="Sam Dubois"
                      />
                    </Field>
                  </motion.div>
                ) : (
                  <motion.div
                    key="solo"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-2 gap-4 overflow-hidden"
                  >
                    <Field label="Prénom">
                      <input
                        className="field-input"
                        value={config.firstName}
                        onChange={(e) => update("firstName", e.target.value)}
                        placeholder="Alex"
                      />
                    </Field>
                    <Field label="Nom">
                      <input
                        className="field-input"
                        value={config.lastName}
                        onChange={(e) => update("lastName", e.target.value)}
                        placeholder="Martin"
                      />
                    </Field>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Pays">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg pointer-events-none">
                      {flagEmoji(config.countryCode)}
                    </span>
                    <select
                      className="field-input pl-11 appearance-none cursor-pointer"
                      value={config.countryCode}
                      onChange={(e) => onCountry(e.target.value)}
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code} className="bg-smoke">
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>
                <Field label="Ville">
                  <input
                    className="field-input"
                    value={config.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="Paris"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Field label="Année">
                  <input
                    className="field-input"
                    value={config.year}
                    onChange={(e) => update("year", e.target.value)}
                    placeholder="2025"
                  />
                </Field>
                <Field label="Catégorie">
                  <input
                    className="field-input"
                    value={config.category}
                    onChange={(e) => update("category", e.target.value)}
                    placeholder="Elite"
                  />
                </Field>
                <Field label="Classement">
                  <input
                    className="field-input"
                    value={config.ranking}
                    onChange={(e) => update("ranking", e.target.value)}
                    placeholder="1"
                  />
                </Field>
              </div>

              {/* image */}
              <Field label="Visuel central">
                <label className="flex items-center gap-4 cursor-pointer group">
                  <div className="w-16 h-16 rounded-xl border border-dashed border-white/15 flex items-center justify-center overflow-hidden bg-smoke/60 group-hover:border-accent/40 transition-colors shrink-0">
                    {config.centralImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={config.centralImage}
                        alt="Aperçu"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-mist text-xl">+</span>
                    )}
                  </div>
                  <div className="text-sm">
                    <div className="text-pearl">
                      {config.centralImage ? "Changer l'image" : "Ajouter une image"}
                    </div>
                    <div className="text-mist text-xs mt-0.5">
                      PNG, JPG · max 3 Mo
                    </div>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onImage}
                  />
                </label>
                {config.centralImage && (
                  <button
                    onClick={() => update("centralImage", null)}
                    className="text-xs text-mist hover:text-pearl mt-2"
                  >
                    Retirer l&apos;image
                  </button>
                )}
              </Field>
            </div>

            {/* order box */}
            <div className="glass rounded-2xl p-6 mt-6">
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-sm text-mist">
                  Cadre {isDuo ? "Duo" : "Solo"}
                </span>
                <span className="text-2xl font-semibold">
                  {PRICE_EUR.toLocaleString("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </span>
              </div>
              <div className="text-xs text-mist mb-5">
                Livraison gratuite · Fabriqué à la demande
              </div>

              {error && (
                <div className="text-xs text-red-400 mb-3 bg-red-400/10 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={checkout}
                disabled={loading}
                className="w-full py-4 rounded-full bg-pearl text-ink font-medium hover:bg-white transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                    Redirection…
                  </>
                ) : (
                  "Commander mon cadre"
                )}
              </motion.button>
              <p className="text-center text-[11px] text-mist mt-3">
                Paiement sécurisé via Stripe
              </p>
            </div>
          </motion.div>

          {/* RIGHT — sticky preview */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <FramePreview config={config} />
              <p className="text-center text-xs text-mist mt-2">
                Déplacez la souris sur le cadre · survolez pour zoomer
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}
