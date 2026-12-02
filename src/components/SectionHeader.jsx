/** Cabeçalho padrão das seções: tag verde + título com destaque + subtítulo. */
export default function SectionHeader({ tag, titulo, destaque, children, className = 'mb-16' }) {
  return (
    <div className={`text-center max-w-2xl mx-auto ${className}`}>
      <span className="text-mv-green font-bold text-xs uppercase tracking-[0.2em] block mb-2">{tag}</span>
      <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
        {titulo} <span className="text-mv-green">{destaque}</span>
      </h2>
      {children && <p className="text-gray-400 text-sm sm:text-base">{children}</p>}
    </div>
  )
}
