'use client'
import { Collection } from '@/components/Collection'
import type { FieldDef } from '@/components/Field'
import { SettingsForm } from '@/components/SettingsForm'

const fields: FieldDef[] = [
  { key: 'image', label: 'Desktop Image', type: 'image', hint: 'PNG, JPG or WebP, up to 8 MB. A transparent PNG is shown whole; a JPG photo fills the panel' },
  { key: 'mobileImage', label: 'Mobile Image', type: 'image', hint: 'PNG, JPG or WebP, up to 8 MB. Leave empty to use the desktop image on phones' },
  { key: 'published', label: 'Show on the site', type: 'check' },
]

/** Slides only. Their wording, and the banners on other pages, keep what the database already holds. */
export default function Banners() {
  return (
    <Collection path="banners" noun="slide" title="Banners" intro="The slides at the top of the Home page, in the order visitors see them."
      only={(b) => b.placement === 'home'} aside={<SettingsForm group="Slider" />}
      blank={{ placement: 'home', title: '', body: '', image: '', mobileImage: '', imageAlt: '', ctaLabel: 'View products', ctaHref: '/products', published: true }}
      fieldsFor={() => fields} />
  )
}
