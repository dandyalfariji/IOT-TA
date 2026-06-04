export function Toggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-4 text-transparent focus:ring-[#FFD000]/30 shadow-inner ${
        checked ? 'bg-[#FFD000]' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-md ring-1 ring-black/5 ${
          checked ? 'translate-x-6' : 'translate-x-1 border-[#FFD000]'
        }`}
      />
    </button>
  );
}
