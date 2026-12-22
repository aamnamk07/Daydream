import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  disk: 'M3 2h14l4 4v15H3z M7 2v7h10V2 M7 21V13h10v8 M14 4v3',
  folder: 'M2 6h8l2 2h10v12H2z M2 9h20',
  cloud: 'M6 17h12v-2h3v-5h-3V7h-3V4H9v3H6v3H3v5h3z M9 11v2m6-2v2',
  list: 'M5 3h14v18H5z M8 8l1 1 2-2m2 2h3m-8 5 1 1 2-2m2 2h3',
  box: 'M4 9h16v12H4z M3 4h18v5H3z M10 13h4',
  trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  check: 'm5 12 4 4L19 6',
  plus: 'M12 5v14M5 12h14',
  close: 'm6 6 12 12M18 6 6 18',
  minus: 'M5 16h14',
  spark: 'M12 2v5l5 5h5m-10 10v-5l5-5m-5 5-5-5H2m5 0 5-5',
  back: 'M20 12H5m6-6-6 6 6 6',
  next: 'M4 12h15m-6-6 6 6-6 6',
} as const

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter" className="shrink-0"><path d={paths[name]} /></svg>
}

function Wallpaper() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 1h1v1H1z" fill="#4d6cb0" opacity=".16" /></pattern>
        <pattern id="checkers" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0h10v10H0zM10 10h10v10H10z" fill="#fff0ff" opacity=".55" /></pattern>
        <path id="star" d="M-2-22h4v12h4v4h4v4h12v4H10v4H6v4H2v12h-4V10h-4V6h-4V2h-12v-4h12v-4h4v-4h4z" />
      </defs>
      <path fill="#c9dcff" d="M0 0h1440v900H0z" />
      <path d="M-60 652C240 812 435 594 691 530c328-83 583 4 813-264v146c-246 218-516 146-781 203C422 680 219 886-60 765Z" fill="#acd0ff" />
      <path d="M-50 702C264 838 483 620 716 572c289-59 569 6 763-241M-50 712C260 852 486 637 725 587c288-61 569 0 754-237" fill="none" stroke="#ebf3ff" strokeWidth="2" />
      <path d="M-30 555c340 132 512-177 843-63s503 136 667 18v65c-218 125-415 51-657-28C481 435 328 766-30 616Z" fill="#d6ccf9" />
      <g fill="none" stroke="#eef3ff" strokeOpacity=".66">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <path key={i} d={`M0 ${628 + i * i * 4.4}H1440`} />)}
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${720 + (i - 11) * 48} 601L${720 + (i - 11) * 159} 900`} />)}
      </g>
      <path fill="url(#dots)" d="M0 0h1440v900H0z" />
      <g fill="#fff4ff" stroke="#6d83bd" strokeWidth="1.4">
        <use href="#star" transform="translate(271 265) scale(1.04)" />
        <use href="#star" transform="translate(1167 231) scale(1.4)" />
        <use href="#star" transform="translate(1225 278) scale(.55)" />
        <use href="#star" transform="translate(1136 296) scale(.33)" />
        <use href="#star" transform="translate(218 640) scale(.78)" />
        <use href="#star" transform="translate(313 674) scale(.39)" />
        <use href="#star" transform="translate(1286 634) scale(.85)" />
        <use href="#star" transform="translate(1244 673) scale(.42)" />
        <use href="#star" transform="translate(350 119) scale(.32)" />
        <use href="#star" transform="translate(1017 103) scale(.5)" />
      </g>
      <path d="M1105 729h100v40h-100zM175 153h60v20h-60z" fill="url(#checkers)" />
    </svg>
  )
}

function DesktopArt({ folder = false }: { folder?: boolean }) {
  return (
    <svg aria-hidden="true" width="46" height="44" viewBox="0 0 48 46" shapeRendering="crispEdges" className="mx-auto">
      {folder ? <>
        <path fill="#573774" d="M3 13h4V8h15v4h17v4h5v23H5V35H3Z" />
        <path fill="#d49de3" d="M6 15h4v-4h10v4h18v4h3v17H8v-4H6Z" />
        <path fill="#f7bad9" d="M8 19h33v16H8z" /><path fill="#fff0fa" d="M8 19h33v3H8zM8 22h3v10H8z" />
        <path fill="#c680bc" d="M11 33h27v3H11z" />
        <path fill="#fff6fa" d="M26 23h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
      </> : <>
        <path fill="#55376d" d="M8 3h28v4h4v4h4v29h-4v3H7v-4H4V7h4z" />
        <path fill="#aa8ae4" d="M8 6h27v4h4v4h2v25H8z" />
        <path fill="#e7d2fc" d="M8 6h4v31H8zM12 6h23v3H12z" />
        <path fill="#714c99" d="M15 6h18v14H15z" /><path fill="#f8cbe9" d="M18 6h12v11H18z" /><path fill="#a76bb1" d="M25 8h3v7h-3z" />
        <path fill="#fff0fa" d="M13 24h23v15H13z" /><path fill="#e8a3d4" d="M16 33h17v3H16zM16 28h17v2H16z" />
        <path fill="#fff8fc" d="M39 2h2v4h4v2h-4v4h-2V8h-4V6h4z" />
      </>}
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

function CharacterArt({ character, preview = false }: { character: Character; preview?: boolean }) {
  return <svg aria-hidden="true" className={preview ? 'h-7 w-8' : 'h-auto w-[68px] shrink-0 min-[460px]:w-[98px] sm:w-[136px]'} viewBox={preview ? '25 9 84 69' : '0 0 126 96'} shapeRendering="crispEdges">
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
type DeskData = { tasks: Entry[]; notes: Entry[]; draft: string; widget: { color: number; character: Character } }

const widgetColors = [
  { name: 'Sky blue', fill: 'bg-[#c9e4ff]' },
  { name: 'Bubblegum pink', fill: 'bg-[#f9cee7]' },
  { name: 'Soft lilac', fill: 'bg-[#e1d4ff]' },
]

const storageKey = 'daydream-desktop-v1'
const initial: DeskData = {
  draft: '',
  notes: [],
  widget: { color: 0, character: 'cloud' },
  tasks: ['Clear off my desk', 'Pick one thing to start', 'Take a stretch break'].map((text, i) => ({ id: `sample-${i}`, text })),
}

function load(): DeskData {
  try {
    const stored = localStorage.getItem(storageKey)
    if (!stored) return initial
    const saved = JSON.parse(stored) as Partial<DeskData>
    const color = saved.widget?.color ?? initial.widget.color
    return {
      ...initial,
      ...saved,
      widget: {
        color: widgetColors[color] ? color : initial.widget.color,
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

function HomeWidget({ widget, update, choose }: { widget: DeskData['widget']; update: (widget: DeskData['widget']) => void; choose: (mode: Exclude<Mode, 'home'>) => void }) {
  return <div className="flex h-full flex-col gap-3">
    <div className={`flex min-h-0 flex-1 flex-col border border-[#617eab] ${widgetColors[widget.color].fill} shadow-[inset_1px_1px_0_white,2px_2px_0_#b2c3e5]`}>
      <div className="flex min-h-8 items-center gap-2 border-b border-[#617eab] bg-[#f3f7ff] px-2.5 text-sm font-bold"><Icon name="spark" size={16} /> motivation.exe</div>
      <div className="flex min-h-0 flex-1 items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
        <div className="min-w-0">
          <h2 id="view-heading" tabIndex={-1} className="font-display text-2xl leading-none">Welcome to Daydream</h2>
          <blockquote className="mt-2 font-display text-[clamp(1.3rem,4.1vw,2rem)] leading-none">“You don’t need to slay the whole dragon. Just open the document.”</blockquote>
        </div>
        <div className="ml-auto shrink-0"><CharacterArt character={widget.character} /></div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-2 border-t border-[#9bb1d2] bg-[#f3f7ff] px-1 sm:px-3">
        <div role="group" aria-label="Widget color" className="flex">
          {widgetColors.map((color, index) => <button key={color.name} type="button" aria-label={color.name} title={color.name} aria-pressed={widget.color === index} onClick={() => update({ ...widget, color: index })} className="grid size-11 place-items-center">
            <span className={`${color.fill} grid size-6 place-items-center border border-[#4f6894] shadow-[1px_1px_0_#4f6894]`}>{widget.color === index && <Icon name="check" size={14} />}</span>
          </button>)}
        </div>
        <div role="group" aria-label="Pixel buddy" className="flex items-center">
          <span aria-hidden="true" className="mr-1 text-sm font-bold">Buddy:</span>
          {characters.map(item => <button key={item.id} type="button" title={item.name} aria-label={item.name} aria-pressed={widget.character === item.id} onClick={() => update({ ...widget, character: item.id })} className="grid size-11 place-items-center">
            <span className={`grid h-8 w-9 place-items-center border ${widget.character === item.id ? 'border-[#4f6894] bg-[#d8e6ff] shadow-[inset_1px_1px_0_#a1b9e5]' : 'border-transparent hover:border-[#8199c4] hover:bg-[#e6eeff]'}`}><CharacterArt character={item.id} preview /></span>
          </button>)}
        </div>
      </div>
    </div>
    <div className="grid shrink-0 grid-cols-2 gap-2.5">
      {tools.map(tool => <button id={`open-${tool.id}`} key={tool.id} type="button" onClick={() => choose(tool.id)} className={`${action} justify-between px-2.5 ${tool.id === 'dump' ? 'bg-[#f6cde4] hover:bg-[#ffe1ef]' : 'bg-[#c4ddff] hover:bg-[#deedff]'}`}><Icon name={tool.icon} size={19} /><span>{tool.label}</span><span className="hidden sm:block"><Icon name="next" size={16} /></span></button>)}
    </div>
  </div>
}

function Shortcut({ folder, label, onClick, buttonRef }: { folder?: boolean; label: string; onClick: () => void; buttonRef?: React.Ref<HTMLButtonElement> }) {
  return <button ref={buttonRef} type="button" onClick={onClick} className="group flex w-[112px] flex-col items-center gap-1 p-1.5 text-[#45245d]">
    <DesktopArt folder={folder} />
    <span className="whitespace-nowrap px-1 text-sm font-bold group-hover:bg-[#653e8b] group-hover:text-white">{label}</span>
  </button>
}

function Clock() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return <time className="whitespace-nowrap text-sm font-bold tabular-nums">{time.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}</time>
}

function AppDialog({ dialogRef, close, closeRef, children }: { dialogRef: React.RefObject<HTMLDialogElement | null>; close: () => void; closeRef: React.RefObject<HTMLButtonElement | null>; children: ReactNode }) {
  return <dialog ref={dialogRef} aria-labelledby="dialog-title" onClose={close} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-[450px] overflow-auto border-2 border-[#593372] bg-[#f9e0f1] p-1 text-[#482859] shadow-[5px_5px_0_#482859] backdrop:bg-[#39224d]/45">
    <div className="flex items-center justify-between gap-2 bg-[#704591] px-3 text-white">
      <h2 id="dialog-title" className="font-display text-2xl">Saved Dumps</h2>
      <button ref={closeRef} autoFocus type="button" onClick={() => dialogRef.current?.close()} aria-label="Close saved dumps" className="grid size-11 place-items-center hover:bg-[#53316d]"><Icon name="close" /></button>
    </div>
    <div className="p-4">{children}</div>
  </dialog>
}

export default function App() {
  const [data, setData] = useState(load)
  const [mode, setMode] = useState<Mode>('home')
  const [windowState, setWindowState] = useState<'open' | 'minimized' | 'closed'>('open')
  const [entry, setEntry] = useState('')
  const [message, setMessage] = useState('')
  const [storageError, setStorageError] = useState(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const archiveBack = useRef<HTMLButtonElement>(null)
  const archiveClose = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const panelOpen = windowState === 'open'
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

  function openWindow() {
    const next = windowState === 'minimized' ? mode : 'home'
    switchMode(next)
    setWindowState('open')
  }

  function hideWindow(next: 'closed' | 'minimized') {
    setWindowState(next)
    launcher.current?.focus()
  }

  function openArchive() {
    setSelected(null)
    dialog.current?.showModal()
  }

  function selectNote(id: string | null) {
    setSelected(id)
    requestAnimationFrame(() => (id ? archiveBack : archiveClose).current?.focus())
  }

  function saveDraft() {
    if (!data.draft.trim()) return setMessage('Write something before saving.')
    const note = { id: crypto.randomUUID(), text: data.draft.trim() }
    setData(prev => ({ ...prev, notes: [note, ...prev.notes], draft: '' }))
    setMessage('Dump saved.')
  }

  function trashDraft() {
    if (!data.draft) return setMessage('There’s nothing to trash.')
    setData(prev => ({ ...prev, draft: '' }))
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
    const next = data.tasks[index + 1] ?? data.tasks[index - 1]
    setData(prev => ({ ...prev, tasks: prev.tasks.filter(task => task.id !== id) }))
    setMessage('Task checked off.')
    requestAnimationFrame(() => document.getElementById(next ? `task-${next.id}` : 'new-task')?.focus())
  }

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#c9dcff] text-[#27375d]">
      <Wallpaper />
      <div className="relative z-10 flex gap-1 self-start px-2 pt-3 min-[900px]:absolute min-[900px]:top-7 min-[900px]:left-5 min-[900px]:flex-col min-[900px]:gap-3 min-[900px]:p-0">
        <Shortcut label="daydream.exe" onClick={() => openWindow()} buttonRef={launcher} />
        <Shortcut folder label="Saved Dumps" onClick={openArchive} />
      </div>
      <main className="relative flex flex-1 items-center justify-center px-3 py-5 sm:px-6 sm:py-9">
        {panelOpen && <section aria-labelledby="window-title" className="w-full max-w-[616px] border-2 border-[#394d82] bg-[#c7d6fa] p-[3px] shadow-[inset_1px_1px_0_#f5f8ff,5px_6px_0_#5c71a4]">
          <header className="flex min-h-12 items-center gap-2 border border-[#354b86] bg-[#435ba0] px-2.5 text-white shadow-[inset_0_1px_0_#9cb3e8]">
            <Icon name="disk" size={18} />
            <h1 id="window-title" className="whitespace-nowrap font-display text-[26px] leading-none">daydream.exe</h1>
            <span aria-hidden="true" className="mx-1 hidden h-[9px] flex-1 border-y border-[#90a6db] min-[410px]:block"><span className="mt-[3px] block border-t border-[#90a6db]" /></span>
            <div className="ml-auto flex items-center gap-0.5">
              {([{ icon: 'minus', label: 'Minimize', state: 'minimized' }, { icon: 'close', label: 'Close', state: 'closed' }] as const).map(item => <button key={item.state} aria-label={item.label} onClick={() => hideWindow(item.state)} className="group grid size-11 place-items-center text-[#4b285f] focus-visible:outline-white"><span className={`${bevel} grid size-[30px] place-items-center bg-[#f1c9e9] group-hover:bg-[#ffe6f5]`}><Icon name={item.icon} size={17} /></span></button>)}
            </div>
          </header>
          <div className="border-x border-[#8598c3] bg-[#dae5ff] px-2.5 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
            <section aria-labelledby="view-heading" className="flex h-[364px] flex-col border border-[#6178a7] bg-[#f5f8ff] p-3 shadow-[inset_1px_1px_0_white,2px_2px_0_#a9bde4] sm:p-4">
              {mode !== 'home' && <div className="mb-2.5 flex min-h-11 shrink-0 items-center justify-between gap-2 border-b border-[#c4d4f2]">
                <button type="button" onClick={() => switchMode('home', `open-${mode}`)} className="flex min-h-11 items-center gap-1.5 px-2 text-sm font-bold hover:bg-[#e1ebff]"><Icon name="back" size={17} /> Home</button>
                <h2 id="view-heading" tabIndex={-1} className="px-2 font-display text-2xl leading-none">{mode === 'dump' ? 'Mind Dump' : 'To Do'}</h2>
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
          <footer className="flex h-12 items-center justify-between gap-2 border border-[#8598c3] bg-[#cadafa] px-2.5 text-sm sm:px-3">
            <span role="status" className="flex min-w-0 items-center gap-2 leading-tight"><span aria-hidden="true" className="size-2 shrink-0 border border-[#435b90] bg-[#789ce7]" />{storageError ? 'Session only' : message || 'Ready'}</span>
            <span className="shrink-0">{mode === 'dump' ? `${wordCount} ${wordCount === 1 ? 'word' : 'words'}` : mode === 'todo' ? `${data.tasks.length} left` : ''}</span>
          </footer>
        </section>}
      </main>
      <footer aria-label="Desktop taskbar" className="relative z-10 flex min-h-14 items-center gap-2 border-t-2 border-[#f0f5ff] bg-[#b8cbf1] px-2.5 py-1.5 shadow-[0_-1px_0_#6f86b6] sm:gap-3 sm:px-4">
        <button onClick={() => openWindow()} className={`${bevel} flex min-h-11 items-center gap-1.5 bg-[#d4e5ff] px-2.5 text-sm font-bold hover:bg-[#e6f0ff] sm:px-3`}><Icon name="spark" size={18} /> <span>Open</span></button>
        {windowState !== 'closed' && <button aria-pressed={panelOpen} onClick={() => panelOpen ? hideWindow('minimized') : openWindow()} className={`flex min-h-11 min-w-0 items-center gap-2 border border-[#7a92c4] px-2.5 text-sm font-bold sm:w-[180px] ${panelOpen ? 'bg-[#9fb7e8] shadow-[inset_2px_2px_0_#819bd0,inset_-1px_-1px_0_#e2eeff]' : 'bg-[#d2dffe] shadow-[inset_1px_1px_0_#f5f9ff]'}`}><Icon name="disk" size={17} /><span className="truncate">daydream.exe</span></button>}
        <div className="ml-auto flex min-h-10 items-center gap-2 border border-[#8ba0cb] bg-[#cddcfb] px-2 shadow-[inset_1px_1px_0_#96abd5,inset_-1px_-1px_0_#eef4ff] sm:px-3"><span className="hidden sm:block"><Icon name="spark" size={15} /></span><Clock /></div>
      </footer>
      <AppDialog dialogRef={dialog} close={() => setSelected(null)} closeRef={archiveClose}>
        {openedNote ? <>
          <p className="max-h-[42dvh] overflow-auto border border-[#a578b8] bg-[#fff7fc] p-3 text-sm leading-6 wrap-anywhere whitespace-pre-wrap">{openedNote.text}</p>
          <div className="mt-3 flex flex-wrap justify-between gap-2">
            <button ref={archiveBack} onClick={() => selectNote(null)} className={`${action} bg-[#e5c8f2]`}>Back to dumps</button>
            <button onClick={() => { setData(prev => ({ ...prev, notes: prev.notes.filter(note => note.id !== openedNote.id) })); selectNote(null) }} className={`${action} bg-[#f6cde4]`}><Icon name="trash" size={17} /> Trash dump</button>
          </div>
        </> : data.notes.length ? <ul className="space-y-2">{data.notes.map(note => <li key={note.id}><button onClick={() => selectNote(note.id)} className="flex min-h-11 w-full items-center gap-2 border border-[#ac7dbc] bg-[#fff5fb] px-3 text-left text-sm hover:bg-[#edd1f1]"><Icon name="disk" size={17} /><span className="min-w-0 truncate">{note.text}</span></button></li>)}</ul> : <p className="border border-[#ac7dbc] bg-[#fff5fb] p-3 text-sm">No saved dumps yet. Use Save Dump to keep a thought for later.</p>}
      </AppDialog>
    </div>
  )
}
