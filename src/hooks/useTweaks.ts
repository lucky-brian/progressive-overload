import { useState, useCallback } from 'react'
import type { Tweaks } from '../types'

type SetTweak = (keyOrEdits: keyof Tweaks | Partial<Tweaks>, val?: Tweaks[keyof Tweaks]) => void

const LS_KEY = 'po_tweaks'

function loadTweaks(defaults: Tweaks): Tweaks {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return defaults
    return { ...defaults, ...JSON.parse(raw) }
  } catch {
    return defaults
  }
}

function saveTweaks(values: Tweaks) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(values))
  } catch {
    // localStorage unavailable
  }
}

export function useTweaks(defaults: Tweaks): [Tweaks, SetTweak] {
  const [values, setValues] = useState<Tweaks>(() => loadTweaks(defaults))

  const setTweak = useCallback<SetTweak>((keyOrEdits, val) => {
    const edits: Partial<Tweaks> =
      typeof keyOrEdits === 'object' && keyOrEdits !== null
        ? keyOrEdits
        : { [keyOrEdits as string]: val } as Partial<Tweaks>
    setValues((prev) => {
      const next = { ...prev, ...edits }
      saveTweaks(next)
      return next
    })
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*')
  }, [])

  return [values, setTweak]
}
