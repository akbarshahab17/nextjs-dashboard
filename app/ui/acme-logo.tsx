import { GlobeAltIcon } from '@heroicons/react/24/outline';
// Remove or replace the next import if '@/app/ui/fonts' does not exist or is incorrect
// import { lusitana } from '@/app/ui/fonts';

const lusitana = { className: '' }; // Temporary fallback, replace with actual font or style if desired

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <GlobeAltIcon className="h-12 w-12 rotate-[15deg]" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}
