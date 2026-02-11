import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDodgingButton } from '../hooks/useDodgingButton';

interface ValentineAskPageProps {
  onAccept: () => void;
}

export default function ValentineAskPage({ onAccept }: ValentineAskPageProps) {
  const [attemptCount, setAttemptCount] = useState(0);
  const { position, message, handleDodge } = useDodgingButton();

  const handleNoAttempt = (e: React.PointerEvent) => {
    e.preventDefault();
    setAttemptCount(prev => prev + 1);
    handleDodge();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating hearts decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-[10%] left-[15%] w-8 h-8 text-primary/20 float-animation" style={{ animationDelay: '0s' }} />
        <Heart className="absolute top-[20%] right-[20%] w-6 h-6 text-accent/20 float-animation" style={{ animationDelay: '0.5s' }} />
        <Heart className="absolute bottom-[15%] left-[25%] w-10 h-10 text-primary/15 float-animation" style={{ animationDelay: '1s' }} />
        <Heart className="absolute bottom-[25%] right-[15%] w-7 h-7 text-accent/15 float-animation" style={{ animationDelay: '1.5s' }} />
        <Heart className="absolute top-[40%] left-[10%] w-5 h-5 text-primary/20 float-animation" style={{ animationDelay: '2s' }} />
        <Heart className="absolute top-[60%] right-[10%] w-9 h-9 text-accent/20 float-animation" style={{ animationDelay: '2.5s' }} />
      </div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-romantic-lg p-8 md:p-12 border-2 border-primary/10 animate-fade-in">
          {/* Header with heart icon */}
          <div className="flex justify-center mb-8">
            <div className="bg-primary/10 rounded-full p-6 pulse-heart">
              <Heart className="w-16 h-16 text-primary fill-primary" />
            </div>
          </div>

          {/* Main question */}
          <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4 text-foreground">
            Hey Pramisha! 💕
          </h1>
          <p className="text-xl md:text-2xl text-center mb-8 text-muted-foreground font-medium">
            Will you be my Valentine?
          </p>

          {/* Message display */}
          {message && (
            <div className="mb-6 p-4 bg-accent/20 rounded-2xl border border-accent/30 animate-slide-up">
              <p className="text-center text-accent-foreground font-medium">
                {message}
              </p>
            </div>
          )}

          {/* Buttons container */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative min-h-[120px]">
            {/* Yes button - always in the same place */}
            <Button
              onClick={onAccept}
              size="lg"
              className="w-full sm:w-48 h-16 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-romantic transition-all hover:scale-105 hover:shadow-romantic-lg"
            >
              <Heart className="w-6 h-6 mr-2 fill-current" />
              Yes! 💖
            </Button>

            {/* No button - dodges on pointer enter/down */}
            <Button
              onPointerEnter={handleNoAttempt}
              onPointerDown={handleNoAttempt}
              variant="outline"
              size="lg"
              className="w-full sm:w-48 h-16 text-xl font-bold border-2 border-muted-foreground/30 hover:bg-muted rounded-2xl transition-all"
              style={{
                position: attemptCount > 0 ? 'fixed' : 'relative',
                left: attemptCount > 0 ? `${position.x}px` : 'auto',
                top: attemptCount > 0 ? `${position.y}px` : 'auto',
                transition: 'all 0.3s ease-out',
                zIndex: 50,
              }}
            >
              No 😢
            </Button>
          </div>

          {/* Attempt counter (subtle) */}
          {attemptCount > 0 && (
            <p className="text-center mt-6 text-sm text-muted-foreground">
              Nice try! Attempt #{attemptCount} 😊
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
