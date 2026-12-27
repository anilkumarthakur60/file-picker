import { useMemo, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import * as Dialog from '@radix-ui/react-dialog'
import { createMemoryAdapter } from '@anil-labs/file-picker-core'
import type { MediaItem } from '@anil-labs/file-picker-core'
import { useFilePicker } from '@anil-labs/file-picker-react'
import '@anil-labs/file-picker-core/styles.css'

// `/` opens the picker from the page, `/?dialog` from inside a Radix dialog.
const params = new URLSearchParams(location.search)
const theme = params.get('theme') === 'dark' ? 'dark' : 'light'

const pixel =
  'data:image/svg+xml,' +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"/>')

const media = Array.from({ length: 3 }, (_, i): MediaItem => ({
  id: i + 1,
  folderId: null,
  filename: `photo-${i + 1}.svg`,
  extension: 'svg',
  mimeType: 'image/svg+xml',
  type: 'image',
  alt: null,
  size: 1000,
  src: pixel,
  tags: ['sample'],
}))

function Picker({ container }: { container?: () => HTMLElement | null }) {
  const adapter = useMemo(() => createMemoryAdapter({ media, latency: 0 }), [])
  const { open, selected } = useFilePicker({
    adapter,
    multiple: true,
    theme,
    searchDebounce: 0,
    ...(container ? { container } : {}),
  })
  return (
    <>
      <button onClick={open}>Open picker</button>
      <output>{selected.length}</output>
    </>
  )
}

function InDialog() {
  const content = useRef<HTMLDivElement>(null)
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay style={{ position: 'fixed', inset: 0, background: '#0008' }} />
        <Dialog.Content
          ref={content}
          data-testid="host"
          aria-describedby={undefined}
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            width: 440,
            overflow: 'hidden',
            background: '#fff',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Dialog.Title>Host dialog</Dialog.Title>
          <Picker container={() => content.current} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

createRoot(document.getElementById('root')!).render(
  params.has('dialog') ? <InDialog /> : <Picker />,
)
