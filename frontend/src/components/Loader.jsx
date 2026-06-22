const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-64 gap-4">
      <div className="w-8 h-8 border-2 border-gray-200 border-t-black animate-spin" />
      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Loading</p>
    </div>
  )
}

export default Loader