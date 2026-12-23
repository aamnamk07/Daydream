import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  disk: 'M3 2h14l4 4v15H3z M7 2v7h10V2 M7 21V13h10v8 M14 4v3',
  folder: 'M2 6h8l2 2h10v12H2z M2 9h20',
  cloud: 'M6 17h12v-2h3v-5h-3V7h-3V4H9v3H6v3H3v5h3z M9 11v2m6-2v2',
  list: 'M5 3h14v18H5z M8 8l1 1 2-2m2 2h3m-8 5 1 1 2-2m2 2h3',
  trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  check: 'm5 12 4 4L19 6',
  plus: 'M12 5v14M5 12h14',
  close: 'm6 6 12 12M18 6 6 18',
  spark: 'M12 2v5l5 5h5m-10 10v-5l5-5m-5 5-5-5H2m5 0 5-5',
  back: 'M20 12H5m6-6-6 6 6 6',
  next: 'M4 12h15m-6-6 6 6-6 6',
} as const

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter" className="shrink-0"><path d={paths[name]} /></svg>
}

function DiskArt() {
  return (
    <svg aria-hidden="true" width="27" height="26" viewBox="0 0 48 46" shapeRendering="crispEdges" className="shrink-0">
        <path fill="#55376d" d="M8 3h28v4h4v4h4v29h-4v3H7v-4H4V7h4z" />
        <path fill="#aa8ae4" d="M8 6h27v4h4v4h2v25H8z" />
        <path fill="#e7d2fc" d="M8 6h4v31H8zM12 6h23v3H12z" />
        <path fill="#714c99" d="M15 6h18v14H15z" /><path fill="#f8cbe9" d="M18 6h12v11H18z" /><path fill="#a76bb1" d="M25 8h3v7h-3z" />
        <path fill="#fff0fa" d="M13 24h23v15H13z" /><path fill="#e8a3d4" d="M16 33h17v3H16zM16 28h17v2H16z" />
        <path fill="#fff8fc" d="M39 2h2v4h4v2h-4v4h-2V8h-4V6h4z" />
    </svg>
  )
}

const characters = [
  { id: 'cloud', name: 'Cloud' },
  { id: 'star', name: 'Star' },
  { id: 'cat', name: 'Cat' },
  { id: 'frog', name: 'Frog' },
] as const
type Character = typeof characters[number]['id']

function CharacterArt({ character, preview = false, compact = false }: { character: Character; preview?: boolean; compact?: boolean }) {
  return <svg aria-hidden="true" className={preview ? 'h-7 w-8' : compact ? 'h-10 w-[52px] shrink-0' : 'h-auto w-[68px] shrink-0 min-[420px]:w-[98px] sm:w-[124px]'} viewBox={preview ? '23 9 90 69' : '0 0 126 96'} shapeRendering="crispEdges">
    {!preview && <>
      <path d="M10 49h8v-5h9v-7h10V24h9v-8h9v-5h23v5h10v8h8v11h10v7h9v15h-6v8H99v7H81v7H58v-5H41v-5H28v-6H17v-6h-7z" fill="#e1c5fa" />
      <path d="M11 27h6v-6h3v6h6v3h-6v6h-3v-6h-6zm85-13h5V9h3v5h5v3h-5v5h-3v-5h-5zm11 57h5v-5h3v5h5v3h-5v5h-3v-5h-5zM29 75h4v-4h2v4h4v2h-4v4h-2v-4h-4z" fill="#fff3fb" />
      <path d="M8 60h4v4H8zm112-20h4v4h-4zM31 13h3v3h-3zM86 83h4v4h-4z" fill="#975fb7" />
    </>}
    {character === 'cloud' && <>
      <path d="M39 28h7v-7h9v-5h25v6h10v9h10v8h6v19h-6v8H89v6H48v-5H35v-7h-7V43h5v-9h6z" fill="#693b87" />
      <path d="M43 31h8v-7h8v-3h18v5h9v9h10v8h6v13h-6v6H86v6H49v-5H38v-7h-6V45h6v-9h5z" fill="#fff0fa" />
      <path d="M33 52h11v6h11v5h28v-5h12v-7h7v5h-6v6H86v6H49v-5H38v-7h-5z" fill="#ecbadf" />
    </>}
    {character === 'star' && <>
      <path d="M61 11h12v7h5v8h5v8h20v14h-7v7h-8v21H76v-6h-9v-5h-5v5h-9v6H41V55h-8v-7h-7V34h24v-8h5v-8h6Z" fill="#79467a" />
      <path d="M64 15h6v7h5v8h5v8h19v8h-7v7h-8v19h-6v-6h-9v-5h-9v5h-9v6h-6V53h-8v-7h-7v-8h23v-8h5v-8h6Z" fill="#ffe18c" />
      <path d="M64 15h6v7h-6zM56 30h5v8h-5zM34 38h16v4H34z" fill="#fff5bd" />
      <path d="M46 63h6v4h-6zm30 2h5v5h-5zm9-16h5v4h-5z" fill="#efa77e" />
    </>}
    {character === 'cat' && <>
      <path d="M34 17h11v5h7v7h28v-7h7v-5h11v8h5v36h-6v7H86v6H47v-6H36v-7h-6V25h4z" fill="#634478" />
      <path d="M38 21h5v5h7v7h32v-7h7v-5h5v8h5v30h-6v5H84v6H49v-6H38v-5h-4V29h4z" fill="#ffd0a4" />
      <path d="M39 27h4v5h6v8H39zm49 0h5v13H82v-8h6z" fill="#f49db8" />
      <path d="M56 34h5v8h-5zm9 0h5v6h-5zm9 0h5v8h-5zM40 59h9v5h-9zm42 5h9v-5h-9z" fill="#eea46e" />
      <path d="M34 48h12v3H34zm0 7h12v3H34zm55-7h10v3H89zm0 7h10v3H89z" fill="#ad6788" />
    </>}
    {character === 'frog' && <>
      <path d="M40 21h17v5h6v7h9v-7h6v-5h17v5h6v11h5v6h5v16h-6v8H94v6H41v-6H30v-8h-6V43h5v-6h5V26h6z" fill="#3f625f" />
      <path d="M42 25h13v5h5v7h15v-7h5v-5h13v5h4v9h5v6h5v12h-6v8H92v4H43v-4h-9v-8h-6V45h5v-6h5v-9h4z" fill="#b3e9a9" />
      <path d="M31 55h13v5h49v-5h11v4h-5v5h-9v4H45v-4h-9v-5h-5z" fill="#85ca9f" />
    </>}
    <path d={character === 'frog' ? 'M47 36h4v7h-4zm35 0h4v7h-4zM60 48h4v4h7v-4h4v6h-4v2h-7v-2h-4z' : 'M53 43h4v7h-4zm25 0h4v7h-4zM62 51h4v3h5v-3h4v5h-4v2h-5v-2h-4z'} fill="#523368" />
    <path d={character === 'frog' ? 'M39 47h9v4h-9zm49 0h9v4h-9z' : 'M44 51h8v4h-8zm39 0h8v4h-8z'} fill="#e991b8" />
  </svg>
}

type Mode = 'home' | 'dump' | 'todo'
type Entry = { id: string; text: string }
type DeskData = { tasks: Entry[]; notes: Entry[]; draft: string; widget: { character: Character } }

const storageKey = 'daydream-desktop-v1'
const initial: DeskData = {
  draft: '',
  notes: [],
  widget: { character: 'cloud' },
  tasks: [],
}

function load(): DeskData {
  try {
    const stored = localStorage.getItem(storageKey)
    if (!stored) return initial
    const saved = JSON.parse(stored) as Partial<DeskData>
    return {
      ...initial,
      ...saved,
      widget: {
        character: characters.find(item => item.id === saved.widget?.character)?.id ?? initial.widget.character,
      },
    }
  } catch {
    return initial
  }
}

const bevel = 'border border-[#795395] shadow-[inset_1px_1px_0_#fff1ff,inset_-1px_-1px_0_#b584c2,2px_2px_0_#633c82] active:translate-x-px active:translate-y-px active:shadow-[inset_1px_1px_0_#9c73af]'
const action = `${bevel} inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-bold sm:px-4`
const tools = [{ id: 'dump', label: 'Mind Dump', icon: 'cloud' }, { id: 'todo', label: 'To Do', icon: 'list' }] as const
const hourMs = 60 * 60 * 1000
const quotes = [
  'You don’t need to slay the whole dragon. Just open the document.',
  'Do it badly. You can make it weirdly good later.',
  'Your brain has 37 tabs open. Let’s close one.',
  'Start small. Comically small is also fine.',
  'One checked box is a tiny victory parade.',
  'Make a rough draft. It’s allowed to look like dial-up.',
  'Do the easy bit first. That’s not cheating.',
]

function getHourlyQuote(now: number) {
  return quotes[Math.floor(now / hourMs) % quotes.length]
}

function HomeWidget({ widget, update, choose }: { widget: DeskData['widget']; update: (widget: DeskData['widget']) => void; choose: (mode: Exclude<Mode, 'home'>) => void }) {
  const [quote, setQuote] = useState(() => getHourlyQuote(Date.now()))

  useEffect(() => {
    let timer: number
    function syncQuote() {
      window.clearTimeout(timer)
      const now = Date.now()
      setQuote(getHourlyQuote(now))
      timer = window.setTimeout(syncQuote, hourMs - (now % hourMs))
    }
    syncQuote()
    document.addEventListener('visibilitychange', syncQuote)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', syncQuote)
    }
  }, [])

  return <div className="flex h-full flex-col gap-3">
    <div className="flex min-h-0 flex-1 flex-col border border-[#617eab] bg-[#c9e4ff] shadow-[inset_1px_1px_0_white,2px_2px_0_#b2c3e5]">
      <div className="flex min-h-8 items-center gap-2 border-b border-[#617eab] bg-[#f3f7ff] px-2.5 text-sm font-bold"><Icon name="spark" size={16} /> motivation.exe</div>
      <div className="flex min-h-0 flex-1 items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
        <div className="min-w-0">
          <h2 id="view-heading" tabIndex={-1} className="font-display text-2xl leading-none">Welcome to Daydream</h2>
          <blockquote className="mt-2 font-display text-[clamp(1.3rem,4.1vw,2rem)] leading-none">“{quote}”</blockquote>
        </div>
        <div className="ml-auto shrink-0"><CharacterArt character={widget.character} /></div>
      </div>
      <div role="group" aria-label="Pixel buddy" className="flex shrink-0 items-center justify-center border-t border-[#9bb1d2] bg-[#f3f7ff] px-1 sm:px-3">
          <span aria-hidden="true" className="mr-1 hidden text-sm font-bold min-[300px]:inline">Buddy:</span>
          {characters.map(item => <button key={item.id} type="button" title={item.name} aria-label={item.name} aria-pressed={widget.character === item.id} onClick={() => update({ character: item.id })} className="grid size-11 place-items-center">
            <span className={`grid h-8 w-9 place-items-center border ${widget.character === item.id ? 'border-[#4f6894] bg-[#d8e6ff] shadow-[inset_1px_1px_0_#a1b9e5]' : 'border-transparent hover:border-[#8199c4] hover:bg-[#e6eeff]'}`}><CharacterArt character={item.id} preview /></span>
          </button>)}
      </div>
    </div>
    <div className="grid shrink-0 grid-cols-2 gap-2.5">
      {tools.map(tool => <button id={`open-${tool.id}`} key={tool.id} type="button" onClick={() => choose(tool.id)} className={`${action} justify-between px-2.5 ${tool.id === 'dump' ? 'bg-[#f6cde4] hover:bg-[#ffe1ef]' : 'bg-[#c4ddff] hover:bg-[#deedff]'}`}><Icon name={tool.icon} size={19} /><span>{tool.label}</span><span className="hidden sm:block"><Icon name="next" size={16} /></span></button>)}
    </div>
  </div>
}

function PixelTrim() {
  return <svg aria-hidden="true" width="46" height="18" viewBox="0 0 46 18" className="shrink-0" shapeRendering="crispEdges">
    <path d="M0 6h28v4H0zm4 4h28v4H4zm8-8h20v4H12z" fill="#92b0f1" />
    <path d="M6 2h6v4H6zm14 8h12v4H20z" fill="#ddedff" />
    <path d="M37 0h3v5h5v3h-5v5h-3V8h-5V5h5zM30 14h4v4h-4z" fill="#f7d0ef" />
  </svg>
}

function AppDialog({ dialogRef, close, closeRef, character, undo, children }: { undo: ReactNode; dialogRef: React.RefObject<HTMLDialogElement | null>; close: () => void; closeRef: React.RefObject<HTMLButtonElement | null>; character: Character; children: ReactNode }) {
  return <dialog ref={dialogRef} aria-labelledby="dialog-title" onClose={close} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-[450px] overflow-auto border-2 border-[#593372] bg-[#f9e0f1] p-1 text-[#482859] shadow-[5px_5px_0_#482859] backdrop:bg-[#39224d]/45">
    <div className="flex items-center justify-between gap-2 bg-[#704591] px-3 text-white">
      <h2 id="dialog-title" className="font-display text-2xl">Saved Dumps</h2>
      <span className="ml-auto"><CharacterArt character={character} compact /></span>
      <button ref={closeRef} autoFocus type="button" onClick={() => dialogRef.current?.close()} aria-label="Close saved dumps" className="grid size-11 shrink-0 place-items-center hover:bg-[#53316d]"><Icon name="close" /></button>
    </div>
    <div className="p-4">{children}{undo}</div>
  </dialog>
}

export default function App() {
  const [data, setData] = useState(load)
  const [mode, setMode] = useState<Mode>('home')
  const [entry, setEntry] = useState('')
  const [message, setMessage] = useState('')
  const [storageError, setStorageError] = useState(false)
  const [undo, setUndo] = useState<{ label: string; restore: (data: DeskData) => DeskData } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const archiveBack = useRef<HTMLButtonElement>(null)
  const archiveClose = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const wordCount = data.draft.trim() ? data.draft.trim().split(/\s+/).length : 0
  const openedNote = data.notes.find(note => note.id === selected)

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)) }
    catch { setStorageError(true) }
  }, [data])

  function switchMode(next: Mode, focusId = 'view-heading') {
    setMode(next)
    setMessage('')
    requestAnimationFrame(() => document.getElementById(focusId)?.focus())
  }

  function openArchive() {
    setSelected(null)
    dialog.current?.showModal()
  }

  function selectNote(id: string | null) {
    setSelected(id)
    requestAnimationFrame(() => (id ? archiveBack : archiveClose).current?.focus())
  }

  // Keeps only the most recent delete, until it is undone or replaced.
  function runUndo() {
    if (!undo) return
    setData(undo.restore)
    setUndo(null)
    setMessage('Restored.')
  }

  const insertAt = (list: Entry[], index: number, item: Entry) => [...list.slice(0, index), item, ...list.slice(index)]

  function trashNote(note: Entry) {
    const index = data.notes.findIndex(item => item.id === note.id)
    setData(prev => ({ ...prev, notes: prev.notes.filter(item => item.id !== note.id) }))
    setUndo({ label: 'Dump deleted', restore: prev => ({ ...prev, notes: insertAt(prev.notes, index, note) }) })
    selectNote(null)
  }

  function saveDraft() {
    if (!data.draft.trim()) return setMessage('Write something before saving.')
    const note = { id: crypto.randomUUID(), text: data.draft.trim() }
    setData(prev => ({ ...prev, notes: [note, ...prev.notes], draft: '' }))
    setMessage('Dump saved.')
  }

  function trashDraft() {
    if (!data.draft) return setMessage('There’s nothing to trash.')
    const draft = data.draft
    setData(prev => ({ ...prev, draft: '' }))
    setUndo({ label: 'Dump trashed', restore: prev => ({ ...prev, draft: prev.draft ? `${draft}\n${prev.draft}` : draft }) })
    setMessage('Dump trashed.')
  }

  function addTask(event: FormEvent) {
    event.preventDefault()
    if (!entry.trim()) return
    const task = { id: crypto.randomUUID(), text: entry.trim() }
    setData(prev => ({ ...prev, tasks: [...prev.tasks, task] }))
    setEntry('')
    setMessage('Task added.')
  }

  function completeTask(id: string) {
    const index = data.tasks.findIndex(task => task.id === id)
    const task = data.tasks[index]
    setUndo({ label: 'Task checked off', restore: prev => ({ ...prev, tasks: insertAt(prev.tasks, index, task) }) })
    const next = data.tasks[index + 1] ?? data.tasks[index - 1]
    setData(prev => ({ ...prev, tasks: prev.tasks.filter(task => task.id !== id) }))
    setMessage('Task checked off.')
    requestAnimationFrame(() => document.getElementById(next ? `task-${next.id}` : 'new-task')?.focus())
  }

  return (
    <main className="grid min-h-dvh place-items-center px-3 py-4 text-[#27375d]">
        <section aria-labelledby="window-title" className="w-full max-w-[490px] border-2 border-[#394d82] bg-[#c7d6fa] p-[3px] shadow-[inset_1px_1px_0_#f5f8ff,4px_5px_0_#5c71a4]">
          <header className="flex min-h-12 items-center gap-2 border border-[#354b86] bg-[#435ba0] px-2.5 text-white shadow-[inset_0_1px_0_#9cb3e8]">
            <DiskArt />
            <h1 id="window-title" className="whitespace-nowrap font-display text-[26px] leading-none">daydream.exe</h1>
            <span aria-hidden="true" className="mx-1 h-[9px] flex-1 border-y border-[#90a6db]"><span className="mt-[3px] block border-t border-[#90a6db]" /></span>
            <PixelTrim />
          </header>
          <div className="border-x border-[#8598c3] bg-[#dae5ff] px-2.5 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
            <section aria-labelledby="view-heading" className="flex h-[364px] flex-col border border-[#6178a7] bg-[#f5f8ff] p-3 shadow-[inset_1px_1px_0_white,2px_2px_0_#a9bde4] sm:p-4">
              {mode !== 'home' && <div className="mb-2.5 flex min-h-11 shrink-0 items-center gap-2 border-b border-[#c4d4f2]">
                <button type="button" onClick={() => switchMode('home', `open-${mode}`)} className="flex min-h-11 items-center gap-1.5 px-2 text-sm font-bold hover:bg-[#e1ebff]"><Icon name="back" size={17} /> Home</button>
                <h2 id="view-heading" tabIndex={-1} className="ml-auto font-display text-2xl leading-none">{mode === 'dump' ? 'Mind Dump' : 'To Do'}</h2>
                <span className="shrink-0 border border-[#8aa3d0] bg-[#dceaff] shadow-[inset_1px_1px_0_#abc2e7]"><CharacterArt character={data.widget.character} compact /></span>
              </div>}
              {mode === 'home' ? <HomeWidget widget={data.widget} update={widget => setData(prev => ({ ...prev, widget }))} choose={switchMode} /> : mode === 'dump' ? <>
                <div className="min-h-0 flex-1 border border-[#8296bd] bg-[#fcfdff] p-[2px] shadow-[inset_1px_1px_0_#cfdbf0]">
                  <label htmlFor="thoughts" className="sr-only">Your thoughts</label>
                  <textarea id="thoughts" value={data.draft} onChange={event => { setData(prev => ({ ...prev, draft: event.target.value })); setMessage('') }} placeholder="Type whatever’s on your mind..." spellCheck={false} className="block h-full w-full resize-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%221%22%20height=%2228%22%3E%3Cpath%20d=%22M0%2027.5h1%22%20stroke=%22%23dfe7f7%22/%3E%3C/svg%3E')] bg-position-[0_11px] px-3 py-[11px] text-sm leading-7 placeholder:text-[#56648a] sm:px-3.5" />
                </div>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={saveDraft} className={`${action} bg-[#c4ddff] hover:bg-[#deedff]`}><Icon name="disk" size={17} /> Save Dump</button>
                    <button onClick={trashDraft} className={`${action} bg-[#f6cde4] hover:bg-[#ffe1ef]`}><Icon name="trash" size={17} /> Trash</button>
                  </div>
                  <button onClick={openArchive} className="inline-flex min-h-11 items-center gap-1.5 px-1.5 text-sm font-bold text-[#62377b] underline decoration-[#9a6faf] underline-offset-4 hover:bg-[#f2d8ef]"><Icon name="folder" size={17} /> Saved Dumps{data.notes.length ? ` (${data.notes.length})` : ''}</button>
                </div>
              </> : <>
                <ul aria-label="Incomplete tasks" className="min-h-0 flex-1 overflow-auto border border-[#8296bd] bg-[#fcfdff] shadow-[inset_1px_1px_0_#cfdbf0]">
                  {data.tasks.length ? data.tasks.map(task => <li key={task.id} className="border-b border-[#eddaed]">
                    <button id={`task-${task.id}`} type="button" aria-label={`Complete: ${task.text}`} onClick={() => completeTask(task.id)} className="group flex min-h-11 w-full items-center gap-3 px-3 py-2 text-left text-sm wrap-anywhere hover:bg-[#f9e4f3] focus-visible:outline-offset-[-3px]">
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center border border-[#805598] bg-[#f5ddf4] shadow-[inset_1px_1px_0_white]"><span className="invisible group-hover:visible group-focus-visible:visible"><Icon name="check" size={14} /></span></span>{task.text}
                    </button>
                  </li>) : <li className="p-4 text-sm text-[#755285]">All clear. Add a task whenever you’re ready.</li>}
                </ul>
                <form onSubmit={addTask} className="mt-3.5 flex gap-2">
                  <label htmlFor="new-task" className="sr-only">New task</label>
                  <input id="new-task" value={entry} onChange={event => setEntry(event.target.value)} placeholder="Add a little to do..." className="min-h-11 min-w-0 flex-1 border border-[#8296bd] bg-[#fcfdff] px-3 text-sm shadow-[inset_1px_1px_0_#cfdbf0] placeholder:text-[#56648a]" />
                  <button className={`${action} bg-[#c4ddff] hover:bg-[#deedff]`} type="submit"><Icon name="plus" size={16} /> Add Task</button>
                </form>
              </>}
            </section>
          </div>
          <footer className="flex h-10 items-center gap-2 border border-[#8598c3] bg-[#cadafa] px-2.5 text-sm sm:px-3">
            <span role="status" className="min-w-0 flex-1 leading-tight">{storageError ? 'Session only' : message}</span>
            {undo && <button type="button" onClick={runUndo} title={undo.label} aria-label={`Undo: ${undo.label}`} className="shrink-0 px-2 font-bold underline">Undo</button>}
            <span className="shrink-0">{mode === 'dump' ? `${wordCount} ${wordCount === 1 ? 'word' : 'words'}` : mode === 'todo' ? `${data.tasks.length} left` : ''}</span>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="shrink-0"><path d="m1 13 12-12M5 13l8-8m-4 8 4-4" fill="none" stroke="#6b83b6" /></svg>
          </footer>
        </section>
      <AppDialog dialogRef={dialog} close={() => setSelected(null)} closeRef={archiveClose} character={data.widget.character} undo={undo?.label === 'Dump deleted' && <button type="button" onClick={runUndo} className={`${action} mt-3 bg-[#c4ddff]`}>Undo delete</button>}>
        {openedNote ? <>
          <p className="max-h-[42dvh] overflow-auto border border-[#a578b8] bg-[#fff7fc] p-3 text-sm leading-6 wrap-anywhere whitespace-pre-wrap">{openedNote.text}</p>
          <div className="mt-3 flex flex-wrap justify-between gap-2">
            <button ref={archiveBack} onClick={() => selectNote(null)} className={`${action} bg-[#e5c8f2]`}>Back to dumps</button>
            <button onClick={() => trashNote(openedNote)} className={`${action} bg-[#f6cde4]`}><Icon name="trash" size={17} /> Trash dump</button>
          </div>
        </> : data.notes.length ? <ul className="space-y-2">{data.notes.map(note => <li key={note.id}><button onClick={() => selectNote(note.id)} className="flex min-h-11 w-full items-center gap-2 border border-[#ac7dbc] bg-[#fff5fb] px-3 text-left text-sm hover:bg-[#edd1f1]"><Icon name="disk" size={17} /><span className="min-w-0 truncate">{note.text}</span></button></li>)}</ul> : <p className="border border-[#ac7dbc] bg-[#fff5fb] p-3 text-sm">No saved dumps yet. Use Save Dump to keep a thought for later.</p>}
      </AppDialog>
    </main>
  )
}
