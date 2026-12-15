import { Language } from '../data/content';

interface ColdStorageSchematicProps {
  lang: Language;
  className?: string;
}

export function ColdStorageSchematic({ lang, className = 'h-60' }: ColdStorageSchematicProps) {
  const zones =
    lang === 'fa'
      ? [
          { code: 'ZONE A', label: 'سالن انجماد عمیق', temp: '-25°C', bar: 'w-4/5' },
          { code: 'ZONE B', label: 'سالن خنک و مواد اولیه', temp: '+4°C', bar: 'w-3/4' },
          { code: 'ZONE C', label: 'انبار خشک کنترل‌شده', temp: '+15°C', bar: 'w-11/12' },
        ]
      : [
          { code: 'ZONE A', label: 'Deep Freeze Chambers', temp: '-25°C', bar: 'w-4/5' },
          { code: 'ZONE B', label: 'Chilled Ingredient Bays', temp: '+4°C', bar: 'w-3/4' },
          { code: 'ZONE C', label: 'Climate-Controlled Dry', temp: '+15°C', bar: 'w-11/12' },
        ];

  return (
    <div className={`${className} bg-[#133126] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden`}>
      {/* Architectural Grid Background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cold-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cold-grid)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#D8B478]">
        <span>{lang === 'fa' ? 'شماتیک زنجیره سرد' : 'COLD-CHAIN ARCHITECTURE'}</span>
        <span>WMS · FEFO</span>
      </div>

      <div className="relative z-10 space-y-3 my-auto">
        {zones.map((zone) => (
          <div key={zone.code} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/90 font-medium">{zone.label}</span>
              <span className="font-mono tabular-nums text-[#D8B478] font-semibold" dir="ltr">
                {zone.temp}
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/10 overflow-hidden">
              <div className={`h-full bg-[#C59B57] ${zone.bar}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-white/65 border-t border-white/15 pt-2.5">
        <span>{lang === 'fa' ? 'پایش حرارتی ۲۴ ساعته' : '24/7 Thermal Telemetry'}</span>
        <span className="font-mono tabular-nums" dir="ltr">
          12 DOCKS
        </span>
      </div>
    </div>
  );
}
