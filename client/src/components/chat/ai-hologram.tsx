import { useEffect, useState } from "react";
import { Bot } from "lucide-react";

interface AIHologramProps {
  isStreaming?: boolean;
  isListening?: boolean;
  chatType?: "general" | "private" | "design" | "wholesale";
}

export default function AIHologram({ 
  isStreaming = false, 
  isListening = false,
  chatType = "wholesale" 
}: AIHologramProps) {
  const [lipAnimation, setLipAnimation] = useState<"idle" | "speaking" | "listening">("idle");

  // Update animation state based on props
  useEffect(() => {
    if (isStreaming) {
      setLipAnimation("speaking");
    } else if (isListening) {
      setLipAnimation("listening");
    } else {
      setLipAnimation("idle");
    }
  }, [isStreaming, isListening]);

  // Get static classes for chat type
  const getThemeClasses = () => {
    switch (chatType) {
      case "wholesale":
        return "theme-wholesale";
      case "design":
        return "theme-design";
      case "private":
        return "theme-private";
      default:
        return "theme-general";
    }
  };

  const themeClass = getThemeClasses();

  return (
    <div className={`ai-hologram-container w-full h-full flex flex-col items-center justify-center p-4 ${themeClass}`}>
      {/* Holographic Frame - элегантный дизайн */}
      <div className="relative w-52 h-64 border-2 holographic-frame rounded-xl holographic backdrop-blur-sm">
        {/* Corner Decorations */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 holographic-corner"></div>
        <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 holographic-corner"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 holographic-corner"></div>
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 holographic-corner"></div>

        {/* Holographic Grid Background */}
        <div className="absolute inset-0 holographic-grid"></div>

        {/* Scanning Lines */}
        <div className="absolute inset-0 scan-lines"></div>

        {/* Beautiful AI Avatar */}
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* AI Head - округлая красивая голова */}
          <div className="relative w-24 h-28 beautiful-ai-head rounded-full">
            
            {/* Outer Glow Ring */}
            <div className="absolute -inset-2 head-glow rounded-full animate-pulse"></div>
            
            {/* Beautiful Eyes */}
            <div className="absolute top-6 left-4 w-4 h-4 beautiful-eye rounded-full">
              <div className="w-full h-full eye-outer rounded-full">
                <div className="absolute inset-1 eye-inner rounded-full animate-pulse"></div>
                <div className="absolute top-1 left-1 w-1.5 h-1.5 eye-pupil rounded-full"></div>
              </div>
            </div>
            <div className="absolute top-6 right-4 w-4 h-4 beautiful-eye rounded-full">
              <div className="w-full h-full eye-outer rounded-full">
                <div className="absolute inset-1 eye-inner rounded-full animate-pulse"></div>
                <div className="absolute top-1 left-1 w-1.5 h-1.5 eye-pupil rounded-full"></div>
              </div>
            </div>
            
            {/* Elegant Mouth - анимированный */}
            <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
              lipAnimation === 'speaking' ? 'mouth-speaking' : 
              lipAnimation === 'listening' ? 'mouth-listening' : 
              'mouth-idle'
            }`}>
              <div className="w-8 h-3 beautiful-mouth rounded-full relative">
                <div className={`absolute inset-0 mouth-glow rounded-full transition-all duration-200 ${
                  lipAnimation === 'speaking' ? 'mouth-active' : ''
                }`}></div>
                {/* Voice indicators for speaking */}
                {lipAnimation === 'speaking' && (
                  <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                    <div className="w-1 h-1 voice-particle animate-ping"></div>
                    <div className="w-1 h-1 voice-particle animate-ping" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-1 h-1 voice-particle animate-ping" style={{animationDelay: '0.4s'}}></div>
                  </div>
                )}
              </div>
            </div>

            {/* Energy Lines around head */}
            <div className="absolute inset-0 energy-lines rounded-full"></div>
          </div>

          {/* Status Indicator */}
          <div className="mt-6 flex items-center space-x-2">
            <Bot className={`h-4 w-4 holographic-icon ${isStreaming ? 'animate-pulse' : ''}`} />
            <span className="text-xs holographic-text font-mono">
              {isStreaming ? 'ГОВОРИТ' : isListening ? 'СЛУШАЕТ' : 'ГОТОВ'}
            </span>
          </div>

          {/* Data Streams */}
          {isStreaming && (
            <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
              <div className="flex flex-col space-y-1">
                <div className="w-12 h-0.5 data-stream data-stream-1 animate-pulse"></div>
                <div className="w-8 h-0.5 data-stream data-stream-2 animate-pulse"></div>
                <div className="w-10 h-0.5 data-stream data-stream-3 animate-pulse"></div>
              </div>
            </div>
          )}
        </div>

        {/* Power Core */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full power-core animate-pulse"></div>
      </div>

      {/* Base Platform */}
      <div className="w-54 h-2 holographic-base rounded-full mt-2"></div>
    </div>
  );
}