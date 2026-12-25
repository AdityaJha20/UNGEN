import { useOS } from '../state/os'

const FIELD = 'bg-white rounded-lg border border-black/15 px-3 py-2 text-[12px] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#0A84FF]'

export function Contact() {
  const { showToast } = useOS()
  return (
    <form
      className="space-y-3.5"
      onSubmit={e => {
        e.preventDefault()
        showToast('PROTOTYPE FORM — USE DIRECT STUDIO EMAIL FOR LIVE SUBMISSIONS.')
      }}
    >
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div><div className="text-[11px] text-neutral-500 font-medium">Enquiries &amp; Project Starter</div><h2 className="font-headline text-[30px] leading-none m-0 mt-0.5">LET'S START SOMETHING.</h2></div>
        <span className="text-[10px] bg-[#D5E637] rounded-full px-2.5 py-0.5 font-semibold">Prototype Form</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        <input type="text" placeholder="Your Name" aria-label="Your Name" autoComplete="name" className={FIELD} />
        <input type="email" placeholder="Email Address" aria-label="Email Address" autoComplete="email" className={FIELD} />
      </div>
      <select aria-label="Enquiry type" className="w-full bg-white rounded-lg border border-black/15 px-3 py-2 text-[12px]">
        <option>Brand &amp; Marketing Strategy</option>
        <option>Creative Production</option>
        <option>Monthly Partnership</option>
        <option>Creator Network Enquiry</option>
      </select>
      <textarea rows={2} placeholder="Tell us what you want to ungenerate..." aria-label="Project details" className={`w-full ${FIELD}`} />
      <button type="submit" className="w-full bg-[#0A84FF] hover:bg-[#0655FF] text-white rounded-lg py-2 text-[12px] font-semibold cursor-pointer border-0 shadow-sm transition-colors">Send Enquiry (Prototype)</button>
    </form>
  )
}
