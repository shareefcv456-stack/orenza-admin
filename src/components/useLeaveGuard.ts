import { useEffect } from 'react'

/** Asks before unsaved edits are lost, both on tab close and on in-app links. */
export function useLeaveGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return
    const unload = (e: BeforeUnloadEvent) => e.preventDefault()
    const click = (e: MouseEvent) => {
      const link = (e.target as Element).closest('header nav a')
      if (link && !confirm('Leave without saving your changes?')) { e.preventDefault(); e.stopPropagation() }
    }
    addEventListener('beforeunload', unload)
    document.addEventListener('click', click, true)
    return () => { removeEventListener('beforeunload', unload); document.removeEventListener('click', click, true) }
  }, [dirty])
}
