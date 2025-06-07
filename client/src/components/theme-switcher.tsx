import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Palette, Check } from "lucide-react";

export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  darkSlate: string;
  neutral: string;
  description: string;
}

const colorPalettes: ColorPalette[] = [
  {
    id: "default",
    name: "Professional Blue",
    primary: "hsl(210, 100%, 45%)",
    secondary: "hsl(215, 25%, 55%)",
    accent: "hsl(45, 100%, 55%)",
    darkSlate: "hsl(210, 24%, 16%)",
    neutral: "hsl(248, 24%, 97%)",
    description: "Classic blue with gold accents"
  },
  {
    id: "forest",
    name: "Forest Green",
    primary: "hsl(142, 76%, 36%)",
    secondary: "hsl(142, 25%, 55%)",
    accent: "hsl(32, 95%, 60%)",
    darkSlate: "hsl(156, 24%, 16%)",
    neutral: "hsl(140, 24%, 97%)",
    description: "Natural green with warm orange"
  },
  {
    id: "slate",
    name: "Modern Slate",
    primary: "hsl(215, 28%, 17%)",
    secondary: "hsl(215, 20%, 65%)",
    accent: "hsl(340, 82%, 52%)",
    darkSlate: "hsl(222, 84%, 5%)",
    neutral: "hsl(210, 24%, 97%)",
    description: "Sophisticated dark with pink accent"
  },
  {
    id: "sunset",
    name: "Sunset Orange",
    primary: "hsl(24, 95%, 53%)",
    secondary: "hsl(24, 25%, 55%)",
    accent: "hsl(45, 100%, 65%)",
    darkSlate: "hsl(14, 24%, 16%)",
    neutral: "hsl(33, 24%, 97%)",
    description: "Warm orange with golden highlights"
  },
  {
    id: "ocean",
    name: "Ocean Teal",
    primary: "hsl(172, 66%, 50%)",
    secondary: "hsl(172, 25%, 55%)",
    accent: "hsl(198, 93%, 60%)",
    darkSlate: "hsl(184, 24%, 16%)",
    neutral: "hsl(180, 24%, 97%)",
    description: "Calming teal with bright blue"
  },
  {
    id: "purple",
    name: "Royal Purple",
    primary: "hsl(271, 81%, 56%)",
    secondary: "hsl(271, 25%, 55%)",
    accent: "hsl(51, 100%, 65%)",
    darkSlate: "hsl(263, 24%, 16%)",
    neutral: "hsl(270, 24%, 97%)",
    description: "Regal purple with gold accent"
  }
];

export function ThemeSwitcher() {
  const [currentPalette, setCurrentPalette] = useState<string>("default");
  const [isOpen, setIsOpen] = useState(false);

  // Load saved theme on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("mosaic-color-palette");
    if (savedTheme && colorPalettes.find(p => p.id === savedTheme)) {
      setCurrentPalette(savedTheme);
      applyColorPalette(colorPalettes.find(p => p.id === savedTheme)!);
    }
  }, []);

  const applyColorPalette = (palette: ColorPalette) => {
    const root = document.documentElement;
    
    console.log('Applying palette:', palette.name);
    
    // Remove existing theme styles
    const existingStyle = document.getElementById('dynamic-theme-styles');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    // Create new style element with theme-specific CSS
    const styleElement = document.createElement('style');
    styleElement.id = 'dynamic-theme-styles';
    styleElement.textContent = `
      :root {
        --primary: ${palette.primary.replace('hsl(', '').replace(')', '')};
        --secondary: ${palette.secondary.replace('hsl(', '').replace(')', '')};
        --accent: ${palette.accent.replace('hsl(', '').replace(')', '')};
        --dark-slate: ${palette.darkSlate};
        --neutral: ${palette.neutral};
      }
      
      .bg-primary, .bg-blue-600 { background-color: ${palette.primary} !important; }
      .text-primary { color: ${palette.primary} !important; }
      .bg-accent, .bg-yellow-500 { background-color: ${palette.accent} !important; }
      .text-accent { color: ${palette.accent} !important; }
      .hover\\:bg-primary:hover, .hover\\:bg-blue-700:hover { background-color: ${palette.primary} !important; }
      .hover\\:bg-yellow-500:hover, .hover\\:bg-accent:hover { background-color: ${palette.accent} !important; }
      .border-primary { border-color: ${palette.primary} !important; }
      .hero-bg { background: linear-gradient(135deg, ${palette.primary} 0%, ${palette.darkSlate} 100%) !important; }
      .bg-neutral { background-color: ${palette.neutral} !important; }
      .bg-dark-slate { background-color: ${palette.darkSlate} !important; }
      .text-dark-slate { color: ${palette.darkSlate} !important; }
      .text-secondary { color: ${palette.secondary} !important; }
      
      /* Navigation specific */
      nav a:hover { color: ${palette.primary} !important; }
      nav a.text-primary { color: ${palette.primary} !important; }
      
      /* Button specific overrides */
      button[class*="bg-accent"] { background-color: ${palette.accent} !important; }
      button[class*="bg-primary"] { background-color: ${palette.primary} !important; }
      button[class*="text-primary"] { color: ${palette.primary} !important; }
      
      /* Services page specific targeting */
      .w-20.h-20.bg-primary { background-color: ${palette.primary} !important; }
      h1.text-dark-slate, h2.text-dark-slate, h3.text-dark-slate { color: ${palette.darkSlate} !important; }
      .text-lg.text-secondary, .text-secondary { color: ${palette.secondary} !important; }
      a[href="/contact"] button { background-color: ${palette.primary} !important; }
      a[href="/contact"] button:hover { background-color: ${palette.primary} !important; filter: brightness(0.9); }
      
      /* Gallery page specific targeting */
      .gallery-item .bg-red-500 { background-color: #dc2626 !important; }
      .gallery-item .bg-green-500 { background-color: #10b981 !important; }
      .gallery-item button.bg-slate-800 { background-color: ${palette.primary} !important; }
      .gallery-item button:hover.bg-slate-900 { background-color: ${palette.primary} !important; filter: brightness(0.9); }
      .gallery-item .bg-green-600 { background-color: ${palette.accent} !important; }
      .gallery-item .hover\\:bg-green-700:hover { background-color: ${palette.accent} !important; filter: brightness(0.9); }
      
      /* Card components */
      .bg-white { background-color: white !important; }
      .group:hover .bg-gray-50 { background-color: ${palette.neutral} !important; }
      
      /* Ring colors for active states */
      .ring-2 { --tw-ring-color: ${palette.primary} !important; }
      
      /* Footer targeting */
      footer { background-color: ${palette.darkSlate} !important; }
      footer .text-white { color: white !important; }
      
      /* Contact page targeting */
      .contact-page .bg-primary { background-color: ${palette.primary} !important; }
      .contact-page .text-primary { color: ${palette.primary} !important; }
    `;
    
    document.head.appendChild(styleElement);
    
    // Update data attribute
    root.setAttribute('data-theme', palette.id);
    
    // Save to localStorage
    localStorage.setItem("mosaic-color-palette", palette.id);
    
    // Force repaint
    document.body.style.display = 'none';
    document.body.offsetHeight;
    document.body.style.display = '';
    
    console.log('Theme applied with CSS injection');
  };

  const handlePaletteChange = (palette: ColorPalette) => {
    setCurrentPalette(palette.id);
    applyColorPalette(palette);
    setIsOpen(false);
  };

  const currentPaletteData = colorPalettes.find(p => p.id === currentPalette) || colorPalettes[0];

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border-gray-300 hover:bg-white transition-all duration-300"
          style={{ borderColor: currentPaletteData.primary }}
        >
          <Palette className="h-4 w-4" style={{ color: currentPaletteData.primary }} />
          <span className="hidden sm:inline" style={{ color: currentPaletteData.primary }}>Colors</span>
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-80 p-4" align="end">
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="font-semibold text-lg">Choose Color Palette</h3>
            <p className="text-sm text-gray-600">Customize the website's appearance</p>
            {/* Theme indicator */}
            <div className="mt-2 p-3 rounded-lg border" style={{ 
              backgroundColor: currentPaletteData.primary, 
              color: 'white',
              borderColor: currentPaletteData.accent 
            }}>
              <div className="text-sm font-medium">Current: {currentPaletteData.name}</div>
              <div className="text-xs opacity-90">{currentPaletteData.description}</div>
            </div>
          </div>
          
          <div className="grid gap-3">
            {colorPalettes.map((palette) => (
              <Card 
                key={palette.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                  currentPalette === palette.id 
                    ? 'ring-2 ring-offset-2 shadow-md' 
                    : 'hover:ring-1 hover:ring-gray-300'
                }`}
                onClick={() => handlePaletteChange(palette)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{palette.name}</span>
                        {currentPalette === palette.id && (
                          <Check className="h-4 w-4" style={{ color: palette.primary }} />
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{palette.description}</p>
                      
                      {/* Color preview circles */}
                      <div className="flex gap-1">
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-200" 
                          style={{ backgroundColor: palette.primary }}
                          title="Primary"
                        />
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-200" 
                          style={{ backgroundColor: palette.secondary }}
                          title="Secondary"
                        />
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-200" 
                          style={{ backgroundColor: palette.accent }}
                          title="Accent"
                        />
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-200" 
                          style={{ backgroundColor: palette.darkSlate }}
                          title="Dark"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center pt-2 border-t">
            <p className="text-xs text-gray-500">
              Current: <span className="font-medium">{currentPaletteData.name}</span>
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}