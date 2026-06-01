export function StyleCard() {
  return (
    <div className="fixed top-8 left-8 bg-white border border-gray-200 rounded shadow-lg p-6 w-80 z-50">
      <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">
        Editorial Design System
      </h3>

      {/* Colors */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Colors</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-gray-200 bg-white"></div>
            <span className="text-xs">--paper: #FFFFFF</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-gray-200 bg-[#111111]"></div>
            <span className="text-xs">--ink: #111111</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-gray-200 bg-[#D14836]"></div>
            <span className="text-xs">--accent: #D14836</span>
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Typography</p>
        <div className="space-y-1.5">
          <div className="text-xs">
            <span className="font-bold">Display:</span> Playfair Display
          </div>
          <div className="text-xs">
            <span className="font-bold">Text:</span> Inter
          </div>
        </div>
      </div>

      {/* Type Scale */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Type Scale</p>
        <div className="space-y-1">
          <div className="text-xs">H1: 72/80 (-2%)</div>
          <div className="text-xs">H2: 36/44</div>
          <div className="text-xs">Body: 18/28</div>
          <div className="text-xs">Caption: 14/20</div>
        </div>
      </div>

      {/* Spacing */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Spacing (8pt grid)</p>
        <div className="flex gap-1 items-end">
          <div className="w-1 h-1 bg-gray-300"></div>
          <div className="w-2 h-2 bg-gray-300"></div>
          <div className="w-3 h-3 bg-gray-300"></div>
          <div className="w-4 h-4 bg-gray-300"></div>
          <div className="w-6 h-6 bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-300"></div>
        </div>
        <div className="text-xs mt-1 text-gray-500">4·8·12·16·24·32·48·72</div>
      </div>

      {/* Grid */}
      <div>
        <p className="text-xs text-gray-500 mb-2">Layout Grid</p>
        <div className="text-xs space-y-1">
          <div>12 columns · 24px gutter</div>
          <div>120px margins (L/R)</div>
          <div>8px baseline grid</div>
        </div>
      </div>

      {/* Accessibility */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Contrast Ratio</p>
        <div className="text-xs">
          <div>ink/paper: ≥ 12:1 ✓</div>
          <div>accent: Used sparingly</div>
        </div>
      </div>
    </div>
  );
}
