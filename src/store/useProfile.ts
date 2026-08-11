import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Profile = {
  nom: string
  prenom: string
  telephone: string
  wilaya: string
  commune: string
  adresse: string
}

type ProfileState = {
  profile: Profile
  update: (profile: Partial<Profile>) => void
}

export const useProfile = create<ProfileState>()(
  persist(
    (set) => ({
      profile: {
        nom: 'Benali',
        prenom: 'Farah',
        telephone: '0555 12 34 56',
        wilaya: 'Tlemcen',
        commune: 'Tlemcen',
        adresse: '',
      },
      update: (partial) =>
        set((state) => ({ profile: { ...state.profile, ...partial } })),
    }),
    { name: 'scarf-life-profile' }
  )
)
