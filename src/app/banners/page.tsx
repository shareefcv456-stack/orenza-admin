'use client'
import { Collection } from '@/components/Collection'
import type { FieldDef } from '@/components/Field'
import { SettingsForm } from '@/components/SettingsForm'

const places: [string, string][] = [
  ['home', 'Slides'], ['story', 'Home: about section'], ['enquiry', 'Home and Products: enquiry'],
  ['about', 'About: top'], ['export', 'About: export enquiry'], ['products', 'Products: top'], ['contact', 'Contact: top'],
]
const withImage = ['home', 'story', 'enquiry', 'about', 'export', 'contact']
const withButton = ['home', 'story', 'enquiry', 'export']

const image: FieldDef = { key: 'image', label: 'Image', type: 'image', hint: 'A PNG with a transparent background is shown whole. A JPG photo fills the panel, so its edges may be trimmed. PNG, JPG or WebP, up to 8 MB' }
const button: FieldDef = { key: 'ctaLabel', label: 'Button text', type: 'line', hint: 'Leave empty for no button' }

export default function Banners() {
  return (
    <Collection path="banners" noun="slide" nameKey="title" title="Banners" intro="The slides at the top of the Home page, in the order visitors see them."
      note={(b) => (b.placement === 'home' && b.published ? 'Visible' : '')}
      groupKey="placement" groups={places} aside={<SettingsForm group="Slider" />}
      blank={{ placement: 'home', title: '', body: '', image: '', imageAlt: '', ctaLabel: 'View products', ctaHref: '/products', published: true }}
      fieldsFor={(b) => [
        { key: 'title', label: 'Heading', type: 'line' },
        { key: 'body', label: 'Subtext', type: 'text' },
        ...(withButton.includes(String(b.placement)) ? [button] : []),
        ...(withImage.includes(String(b.placement)) ? [image] : []),
        { key: 'published', label: 'Show on the site', type: 'check' },
      ]} />
  )
}
