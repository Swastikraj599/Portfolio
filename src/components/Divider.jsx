export default function Divider({ label = '✦' }) {
  return (
    <div className="flex items-center gap-4 my-8">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold-dark to-cyan-dim opacity-60" />
      <span className="text-[0.6rem] tracking-[0.35em] uppercase text-gold whitespace-nowrap">
        {label}
      </span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold-dark to-cyan-dim opacity-60" />
    </div>
  )
}
