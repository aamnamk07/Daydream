import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'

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
} as const

function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter" className="shrink-0"><path d={paths[name]} /></svg>
}

function Wallpaper() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#e4dcff" /><stop offset=".45" stopColor="#e9d6fa" /><stop offset=".75" stopColor="#f0b9e4" /><stop offset="1" stopColor="#ba98e7" />
        </linearGradient>
        <radialGradient id="glow"><stop stopColor="#fff4fb" stopOpacity=".85" /><stop offset="1" stopColor="#fff4fb" stopOpacity="0" /></radialGradient>
        <linearGradient id="ribbon" x2="1" y2="1"><stop stopColor="#ab93f5" stopOpacity=".48" /><stop offset=".53" stopColor="#fae8ff" stopOpacity=".45" /><stop offset="1" stopColor="#ffcce8" stopOpacity=".85" /></linearGradient>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 1h1v1H1z" fill="#583677" opacity=".13" /></pattern>
        <pattern id="checkers" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0h10v10H0zM10 10h10v10H10z" fill="#fff0ff" opacity=".55" /></pattern>
        <linearGradient id="floor" x2="0" y2="1"><stop stopColor="#fff4ff" stopOpacity="0" /><stop offset="1" stopColor="#fff4ff" stopOpacity=".65" /></linearGradient>
        <path id="star" d="M-2-22h4v12h4v4h4v4h12v4H10v4H6v4H2v12h-4V10h-4V6h-4V2h-12v-4h12v-4h4v-4h4z" />
      </defs>
      <path fill="url(#sky)" d="M0 0h1440v900H0z" />
      <ellipse cx="730" cy="325" rx="690" ry="518" fill="url(#glow)" />
      <path d="M-60 652C240 812 435 594 691 530c328-83 583 4 813-264v146c-246 218-516 146-781 203C422 680 219 886-60 765Z" fill="url(#ribbon)" />
      <path d="M-50 702C264 838 483 620 716 572c289-59 569 6 763-241M-50 712C260 852 486 637 725 587c288-61 569 0 754-237" fill="none" stroke="#fff2ff" strokeOpacity=".5" strokeWidth="2" />
      <path d="M-30 555c340 132 512-177 843-63s503 136 667 18v65c-218 125-415 51-657-28C481 435 328 766-30 616Z" fill="#a991eb" opacity=".17" />
      <g fill="none" stroke="url(#floor)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <path key={i} d={`M0 ${628 + i * i * 4.4}H1440`} />)}
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${720 + (i - 11) * 48} 601L${720 + (i - 11) * 159} 900`} />)}
      </g>
      <path fill="url(#dots)" d="M0 0h1440v900H0z" />
      <g fill="#fff4ff" stroke="#a37bc8" strokeWidth="1.4">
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

function BannerArt({ todo }: { todo: boolean }) {
  return <svg aria-hidden="true" className="h-[94px] w-[120px] shrink-0 max-sm:h-[67px] max-sm:w-[74px]" viewBox="0 0 126 96" shapeRendering="crispEdges">
    <path d="M10 49h8v-5h9v-7h10V24h9v-8h9v-5h23v5h10v8h8v11h10v7h9v15h-6v8H99v7H81v7H58v-5H41v-5H28v-6H17v-6h-7z" fill="#dda8ed" opacity=".56" />
    <path d="M11 27h6v-6h3v6h6v3h-6v6h-3v-6h-6zm85-13h5V9h3v5h5v3h-5v5h-3v-5h-5zm11 57h5v-5h3v5h5v3h-5v5h-3v-5h-5zM29 75h4v-4h2v4h4v2h-4v4h-2v-4h-4z" fill="#fff3fb" />
    <path d="M8 60h4v4H8zm112-20h4v4h-4zM31 13h3v3h-3zM86 83h4v4h-4z" fill="#975fb7" />
    {todo ? <>
      <path d="M46 17h40v6h7v51h-6v6H46v-5h-6V23h6z" fill="#653882" />
      <path d="M47 22h38v6h4v45H45V27h2z" fill="#fff0fa" />
      <path d="M54 21h24v10H54z" fill="#bb89e1" />
      <path d="M51 41h4v4h4v-7h4v10H51zm0 17h13v10H51zM68 43h14v3H68zm0 18h14v3H68z" fill="#975fb7" />
    </> : <>
      <path d="M39 28h7v-7h9v-5h25v6h10v9h10v8h6v19h-6v8H89v6H48v-5H35v-7h-7V43h5v-9h6z" fill="#693b87" />
      <path d="M43 31h8v-7h8v-3h18v5h9v9h10v8h6v13h-6v6H86v6H49v-5H38v-7h-6V45h6v-9h5z" fill="#fff0fa" />
      <path d="M33 52h11v6h11v5h28v-5h12v-7h7v5h-6v6H86v6H49v-5H38v-7h-5z" fill="#ecbadf" />
      <path d="M53 43h4v7h-4zm25 0h4v7h-4zM62 51h4v3h5v-3h4v5h-4v2h-5v-2h-4z" fill="#693b87" />
      <path d="M44 51h8v4h-8zm39 0h8v4h-8z" fill="#f19fc7" />
    </>}
  </svg>
}

type Mode = 'dump' | 'todo'
type Entry = { id: string; text: string }
type DeskData = { tasks: Entry[]; notes: Entry[]; draft: string }

const storageKey = 'daydream-desktop-v1'
const initial: DeskData = {
  draft: '',
  notes: [],
  tasks: ['Clear off my desk', 'Pick one thing to start', 'Take a stretch break'].map((text, i) => ({ id: `sample-${i}`, text })),
}

function load(): DeskData {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored ? JSON.parse(stored) as DeskData : initial
  } catch {
    return initial
  }
}

const bevel = 'border border-[#795395] shadow-[inset_1px_1px_0_#fff1ff,inset_-1px_-1px_0_#b584c2,2px_2px_0_#633c82] active:translate-x-px active:translate-y-px active:shadow-[inset_1px_1px_0_#9c73af]'
const action = `${bevel} inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm font-bold sm:px-4`
const tabs = [{ id: 'dump', label: 'Mind Dump', icon: 'cloud' }, { id: 'todo', label: 'To Do', icon: 'list' }] as const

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
  const [mode, setMode] = useState<Mode>('dump')
  const [windowState, setWindowState] = useState<'open' | 'minimized' | 'closed'>('open')
  const [entry, setEntry] = useState('')
  const [message, setMessage] = useState('')
  const [storageError, setStorageError] = useState(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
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

  function switchMode(next: Mode) {
    setMode(next)
    setMessage('')
  }

  function openWindow() {
    setWindowState('open')
    requestAnimationFrame(() => tabRefs.current[mode === 'dump' ? 0 : 1]?.focus())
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

  function tabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index
    switchMode(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#e5d6f7] text-[#482859]">
      <Wallpaper />
      <div className="relative z-10 flex gap-1 self-start px-2 pt-3 min-[900px]:absolute min-[900px]:top-7 min-[900px]:left-5 min-[900px]:flex-col min-[900px]:gap-3 min-[900px]:p-0">
        <Shortcut label="daydream.exe" onClick={() => openWindow()} buttonRef={launcher} />
        <Shortcut folder label="Saved Dumps" onClick={openArchive} />
      </div>
      <main className="relative flex flex-1 items-center justify-center px-3 py-5 sm:px-6 sm:py-9">
        {panelOpen && <section aria-labelledby="window-title" className="w-full max-w-[616px] border-2 border-[#4c2b63] bg-[#eabde9] p-[3px] shadow-[inset_1px_1px_0_#fff5ff,5px_6px_0_#694782,12px_16px_34px_#67438542]">
          <header className="flex min-h-12 items-center gap-2 border border-[#522e69] bg-[linear-gradient(100deg,#59357d_0%,#8050a5_53%,#a65c9d_100%)] px-2.5 text-white shadow-[inset_0_1px_0_#c49ad9]">
            <Icon name="disk" size={18} />
            <h1 id="window-title" className="whitespace-nowrap font-display text-[26px] leading-none">daydream.exe</h1>
            <span aria-hidden="true" className="mx-1 hidden h-3 flex-1 bg-[repeating-linear-gradient(to_bottom,#fff6_0px,#fff6_1px,transparent_1px,transparent_4px)] min-[410px]:block" />
            <div className="ml-auto flex items-center gap-0.5">
              {([{ icon: 'minus', label: 'Minimize', state: 'minimized' }, { icon: 'close', label: 'Close', state: 'closed' }] as const).map(item => <button key={item.state} aria-label={item.label} onClick={() => hideWindow(item.state)} className="group grid size-11 place-items-center text-[#4b285f] focus-visible:outline-white"><span className={`${bevel} grid size-[30px] place-items-center bg-[#f1c9e9] group-hover:bg-[#ffe6f5]`}><Icon name={item.icon} size={17} /></span></button>)}
            </div>
          </header>
          <div className="border-x border-[#ac7dbc] bg-[#f5d6ed] px-3 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
            <div role="tablist" aria-label="Tools" className="relative z-10 flex gap-1.5 pl-0.5">
              {tabs.map((tab, i) => <button key={tab.id} ref={el => { tabRefs.current[i] = el }} id={`tab-${tab.id}`} aria-controls="workspace-panel" role="tab" tabIndex={mode === tab.id ? 0 : -1} aria-selected={mode === tab.id} onClick={() => switchMode(tab.id)} onKeyDown={event => tabKeys(event, i)} className={`flex min-h-11 items-center gap-2 border border-[#805598] px-3 text-sm font-bold sm:px-5 ${mode === tab.id ? 'translate-y-px border-b-[#fff0f8] bg-[#fff0f8] shadow-[inset_2px_2px_0_#fffafc]' : 'bg-[#e3b9e7] shadow-[inset_1px_1px_0_#fff0fa] hover:bg-[#efc9ed]'}`}><Icon name={tab.icon} size={19} />{tab.label}</button>)}
            </div>
            <div role="tabpanel" id="workspace-panel" aria-labelledby={`tab-${mode}`} className="border border-[#805598] bg-[#fff0f8] p-3 shadow-[inset_1px_1px_0_white,2px_2px_0_#d2a8d5] sm:p-4">
              <div className="relative flex min-h-[119px] items-center justify-between gap-1 overflow-hidden border border-[#bd92ce] bg-[linear-gradient(115deg,#f7d4eb_0%,#edcef5_57%,#dec6f5_100%)] px-3 py-2 shadow-[inset_1px_1px_0_#fff8fd] sm:px-4">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(#8c59ab30_0.7px,transparent_0.7px)] bg-size-[5px_5px]" />
                <div className="relative min-w-0">
                  <p className="mb-0.5 text-sm font-bold tracking-[.065em] text-[#663d83]">{mode === 'dump' ? '01 / MIND DUMP' : '02 / TO DO'}</p>
                  <h2 className="font-display text-[clamp(1.85rem,5.5vw,3.15rem)] leading-[.96] tracking-[-.025em] text-[#492762]">{mode === 'dump' ? 'Clear your head.' : 'One thing at a time.'}</h2>
                  <p className="mt-2 text-sm leading-snug text-[#5d366c]">{mode === 'dump' ? 'Get it out of your head and onto the page.' : 'No dates. No reminders. Just the next thing.'}</p>
                </div>
                <div className="relative"><BannerArt todo={mode === 'todo'} /></div>
              </div>
              {mode === 'dump' ? <>
                <div className="mt-3.5 border border-[#9e74ae] bg-[#fff9fd] p-[2px] shadow-[inset_1px_1px_0_#d9badf]">
                  <label htmlFor="thoughts" className="sr-only">Your thoughts</label>
                  <textarea id="thoughts" value={data.draft} onChange={event => { setData(prev => ({ ...prev, draft: event.target.value })); setMessage('') }} placeholder="Type whatever’s on your mind..." spellCheck={false} className="block h-[190px] w-full resize-none bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_27px,#eddaed_27px,#eddaed_28px)] bg-position-[0_11px] px-3 py-[11px] text-sm leading-7 placeholder:text-[#755285] sm:px-3.5" />
                </div>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={saveDraft} className={`${action} bg-[#d8b4ef] hover:bg-[#e6c8f8]`}><Icon name="disk" size={17} /> Save Dump</button>
                    <button onClick={trashDraft} className={`${action} bg-[#f6cde4] hover:bg-[#ffe1ef]`}><Icon name="trash" size={17} /> Trash</button>
                  </div>
                  <button onClick={openArchive} className="inline-flex min-h-11 items-center gap-1.5 px-1.5 text-sm font-bold text-[#62377b] underline decoration-[#9a6faf] underline-offset-4 hover:bg-[#f2d8ef]"><Icon name="folder" size={17} /> Saved Dumps{data.notes.length ? ` (${data.notes.length})` : ''}</button>
                </div>
              </> : <>
                <ul aria-label="Incomplete tasks" className="mt-3.5 h-[196px] overflow-auto border border-[#9e74ae] bg-[#fff9fd] shadow-[inset_1px_1px_0_#d9badf]">
                  {data.tasks.length ? data.tasks.map(task => <li key={task.id} className="border-b border-[#eddaed]">
                    <button id={`task-${task.id}`} type="button" aria-label={`Complete: ${task.text}`} onClick={() => completeTask(task.id)} className="group flex min-h-11 w-full items-center gap-3 px-3 py-2 text-left text-sm wrap-anywhere hover:bg-[#f9e4f3] focus-visible:outline-offset-[-3px]">
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center border border-[#805598] bg-[#f5ddf4] shadow-[inset_1px_1px_0_white]"><span className="invisible group-hover:visible group-focus-visible:visible"><Icon name="check" size={14} /></span></span>{task.text}
                    </button>
                  </li>) : <li className="p-4 text-sm text-[#755285]">All clear. Add a task whenever you’re ready.</li>}
                </ul>
                <form onSubmit={addTask} className="mt-3.5 flex gap-2">
                  <label htmlFor="new-task" className="sr-only">New task</label>
                  <input id="new-task" value={entry} onChange={event => setEntry(event.target.value)} placeholder="Add a little to do..." className="min-h-11 min-w-0 flex-1 border border-[#9e74ae] bg-[#fff9fd] px-3 text-sm shadow-[inset_1px_1px_0_#d9badf] placeholder:text-[#755285]" />
                  <button className={`${action} bg-[#d8b4ef] hover:bg-[#e6c8f8]`} type="submit"><Icon name="plus" size={16} /> Add Task</button>
                </form>
              </>}
            </div>
          </div>
          <footer className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border border-[#a578b8] bg-[#e8c3ec] px-2.5 py-1 text-sm sm:px-3">
            <span role="status" className="flex min-w-0 items-center gap-2"><span aria-hidden="true" className="size-2 shrink-0 border border-[#664572] bg-[#9770bc]" />{storageError ? 'Storage unavailable · session only' : message || 'Ready'}</span>
            <span className="flex items-center gap-2.5"><span>{mode === 'dump' ? `${wordCount} ${wordCount === 1 ? 'word' : 'words'}` : `${data.tasks.length} left`}</span><span className="border-l border-[#a578b8] pl-2.5">{storageError ? 'Session only' : 'This browser'}</span></span>
          </footer>
        </section>}
      </main>
      <footer aria-label="Desktop taskbar" className="relative z-10 flex min-h-14 items-center gap-2 border-t-2 border-[#fff0fb] bg-[linear-gradient(#e9d1f8,#d8b8eb)] px-2.5 py-1.5 shadow-[0_-1px_0_#8765a3] sm:gap-3 sm:px-4">
        <button onClick={() => openWindow()} className={`${bevel} flex min-h-11 items-center gap-1.5 bg-[#eccaf1] px-2.5 text-sm font-bold hover:bg-[#f9ddf6] sm:px-3`}><Icon name="spark" size={18} /> <span>Open</span></button>
        {windowState !== 'closed' && <button aria-pressed={panelOpen} onClick={() => panelOpen ? hideWindow('minimized') : openWindow()} className={`flex min-h-11 min-w-0 items-center gap-2 border border-[#956daf] px-2.5 text-sm font-bold sm:w-[180px] ${panelOpen ? 'bg-[#cba8e1] shadow-[inset_2px_2px_0_#b38ccc,inset_-1px_-1px_0_#f4e1fa]' : 'bg-[#e4c7f2] shadow-[inset_1px_1px_0_#fff3ff]'}`}><Icon name="disk" size={17} /><span className="truncate">daydream.exe</span></button>}
        <div className="ml-auto flex min-h-10 items-center gap-2 border border-[#b18ac4] bg-[#e6cdf3] px-2 shadow-[inset_1px_1px_0_#bb9acf,inset_-1px_-1px_0_#f5e4fa] sm:px-3"><span className="hidden sm:block"><Icon name="spark" size={15} /></span><Clock /></div>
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
