import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Heart, MapPin, LogOut, Save, User as UserIcon } from 'lucide-react'
import { useProfile } from '../store/useProfile'
import { useOrders } from '../store/useOrders'
import { useFavorites } from '../store/useFavorites'
import { useToast } from '../store/useToast'

export default function Profile() {
  const profile = useProfile((s) => s.profile)
  const update = useProfile((s) => s.update)
  const orders = useOrders((s) => s.orders)
  const favCount = useFavorites((s) => s.ids.length)
  const showToast = useToast((s) => s.show)

  const [form, setForm] = useState(profile)
  const [editing, setEditing] = useState(false)

  const handleSave = () => {
    update(form)
    setEditing(false)
    showToast('✓ Informations mises à jour')
  }

  return (
    <div className="max-w-2xl mx-auto px-6 md:px-8 py-10 md:py-14 pb-28 md:pb-14">
      <div className="text-center mb-9">
        <div className="w-20 h-20 rounded-full bg-blush mx-auto mb-4 flex items-center justify-center">
          <UserIcon size={30} className="text-plum" strokeWidth={1.4} />
        </div>
        <h1 className="font-display text-2xl text-plum">{profile.prenom} {profile.nom}</h1>
        <p className="text-sm text-charcoal/50">{profile.telephone}</p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 mb-9">
        <Link to="/commandes" className="bg-ivory rounded-2xl p-4 flex items-center gap-3 hover:bg-blush/40 transition-colors">
          <Package size={18} className="text-plum" strokeWidth={1.6} />
          <div>
            <p className="text-sm font-medium text-plum">Mes commandes</p>
            <p className="text-xs text-charcoal/50">{orders.length} commande{orders.length !== 1 ? 's' : ''}</p>
          </div>
        </Link>
        <Link to="/favoris" className="bg-ivory rounded-2xl p-4 flex items-center gap-3 hover:bg-blush/40 transition-colors">
          <Heart size={18} className="text-plum" strokeWidth={1.6} />
          <div>
            <p className="text-sm font-medium text-plum">Mes favoris</p>
            <p className="text-xs text-charcoal/50">{favCount} article{favCount !== 1 ? 's' : ''}</p>
          </div>
        </Link>
      </div>

      <div className="bg-ivory rounded-3xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl text-plum flex items-center gap-2">
            <MapPin size={17} strokeWidth={1.6} /> Mes informations
          </h2>
          {!editing && (
            <button onClick={() => setEditing(true)} className="text-sm text-mauve hover:text-plum font-medium">
              Modifier
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <Field label="Nom" value={form.nom} disabled={!editing} onChange={(v) => setForm((f) => ({ ...f, nom: v }))} />
          <Field label="Prénom" value={form.prenom} disabled={!editing} onChange={(v) => setForm((f) => ({ ...f, prenom: v }))} />
          <Field
            label="Téléphone"
            value={form.telephone}
            disabled={!editing}
            onChange={(v) => setForm((f) => ({ ...f, telephone: v }))}
            className="col-span-2"
          />
          <Field label="Wilaya" value={form.wilaya} disabled={!editing} onChange={(v) => setForm((f) => ({ ...f, wilaya: v }))} />
          <Field label="Commune" value={form.commune} disabled={!editing} onChange={(v) => setForm((f) => ({ ...f, commune: v }))} />
          <Field
            label="Adresse de livraison"
            value={form.adresse}
            disabled={!editing}
            onChange={(v) => setForm((f) => ({ ...f, adresse: v }))}
            className="col-span-2"
          />
        </div>

        {editing && (
          <div className="flex gap-2.5 mt-5">
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 bg-plum text-cream text-sm font-medium px-5 py-2.5 rounded-full hover:bg-plum-soft transition-colors"
            >
              <Save size={14} /> Enregistrer
            </button>
            <button
              onClick={() => {
                setForm(profile)
                setEditing(false)
              }}
              className="text-sm text-charcoal/60 hover:text-plum px-4"
            >
              Annuler
            </button>
          </div>
        )}
      </div>

      <button
        onClick={() => showToast('Déconnexion (prototype)')}
        className="w-full flex items-center justify-center gap-2 text-sm text-charcoal/50 hover:text-[#A14848] mt-8 py-3"
      >
        <LogOut size={15} /> Déconnexion
      </button>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  disabled,
  className = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  disabled?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-wide text-charcoal/40 mb-1.5 block">{label}</label>
      <input
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-cream rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-mauve/40 disabled:text-charcoal/60"
      />
    </div>
  )
}
