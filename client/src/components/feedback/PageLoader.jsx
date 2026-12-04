import { CircuitTMark } from '../common/BrandLogo';

export default function PageLoader({ message = 'Loading Experience...' }) {
  return (
    <div className="fixed inset-0 z-50 bg-[#070615] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <CircuitTMark className="w-12 h-14 animate-pulse" />
        <p className="text-xs tracking-[0.25em] uppercase text-slate-400">{message}</p>
      </div>
    </div>
  );
}
