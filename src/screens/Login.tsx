import { useOS } from '../state/os'

const FIELD = 'w-full bg-white rounded-lg border border-black/15 px-3 py-2 text-[12px] shadow-inner'

export function Login() {
  const { showToast } = useOS()
  return (
    <form
      className="max-w-sm mx-auto space-y-3.5 py-2"
      onSubmit={e => {
        e.preventDefault()
        showToast('PROTOTYPE LOGIN — AUTHENTICATION IS NOT CONNECTED.')
      }}
    >
      <div className="text-center">
        <span className="text-[10px] bg-[#FF432E] text-white rounded-full px-2.5 py-0.5 font-semibold">PROTOTYPE AUTH</span>
        <h2 className="font-headline text-[30px] leading-none m-0 mt-2">UNGEN OS ACCESS.</h2>
      </div>
      <input type="email" placeholder="studio@ungen.example" aria-label="Email" autoComplete="off" className={FIELD} />
      <input type="password" placeholder="••••••••" aria-label="Password" autoComplete="off" className={FIELD} />
      <button type="submit" className="w-full bg-[#0A84FF] hover:bg-[#0655FF] text-white rounded-lg py-2 text-[12px] font-semibold cursor-pointer border-0 shadow-sm">Sign In (Prototype)</button>
    </form>
  )
}
