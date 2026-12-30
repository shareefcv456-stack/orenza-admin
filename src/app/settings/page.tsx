import { SettingsForm } from '@/components/SettingsForm'

export default function Settings() {
  return (
    <>
      <div className="title"><div><h1>Contact &amp; WhatsApp</h1><p>Used by every WhatsApp button, the Contact page and the footer. Leave a field empty to hide it.</p></div></div>
      <SettingsForm group="Contact & WhatsApp" />
    </>
  )
}
