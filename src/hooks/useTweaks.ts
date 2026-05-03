import { useState, useCallback } from 'react'
import type { Tweaks } from '../types'

type SetTweak = (keyOrEdits: keyof Tweaks | Partial<Tweaks>, val?: Tweaks[keyof Tweaks]) => void

export function useTweaks(defaults: Tweaks): [Tweaks, SetTweak] {
  const [values, setValues] = useState<Tweaks>(defaults)

  const setTweak = useCallback<SetTweak>((keyOrEdits, val) => {
    const edits: Partial<Tweaks> =
      typeof keyOrEdits === 'object' && keyOrEdits !== null
        ? keyOrEdits
        : { [keyOrEdits]: val } as Partial<Tweaks>
    setValues((prev) => ({ ...prev, ...edits }))
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*')
  }, [])

  return [values, setTweak]
}
