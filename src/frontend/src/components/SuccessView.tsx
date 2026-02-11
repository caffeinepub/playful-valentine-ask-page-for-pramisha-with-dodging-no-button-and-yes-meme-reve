import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SuccessView() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated hearts celebration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary fill-primary float-animation"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 30}px`,
              height: `${20 + Math.random() * 30}px`,
              opacity: 0.15 + Math.random() * 0.15,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl w-full relative z-10 animate-fade-in">
        <div className="bg-card/90 backdrop-blur-sm rounded-3xl shadow-romantic-lg p-8 md:p-12 border-2 border-primary/20">
          {/* Success header */}
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 rounded-full p-6 pulse-heart">
              <Sparkles className="w-16 h-16 text-primary" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold text-center mb-4 text-primary">
            Yay! 🎉💕
          </h1>
          <p className="text-xl md:text-2xl text-center mb-8 text-foreground font-medium">
            I knew you'd say yes, Pramisha! ❤️
          </p>

          {/* Meme image */}
          <div className="mb-8 rounded-2xl overflow-hidden shadow-romantic-lg border-4 border-primary/20">
            <img
              src="/assets/generated/valentine-meme.dim_1200x800.png"
              alt="Romantic Valentine's Day celebration meme"
              className="w-full h-auto"
            />
          </div>

          {/* Sweet message */}
          <div className="bg-primary/5 rounded-2xl p-6 mb-6 border border-primary/10">
            <p className="text-center text-lg text-foreground/90 leading-relaxed">
              You've made me the happiest person today! 💖<br />
              Can't wait to celebrate this special day with you! 🌹
            </p>
          </div>

          {/* Decorative hearts */}
          <div className="flex justify-center gap-3">
            <Heart className="w-8 h-8 text-primary fill-primary pulse-heart" style={{ animationDelay: '0s' }} />
            <Heart className="w-10 h-10 text-primary fill-primary pulse-heart" style={{ animationDelay: '0.2s' }} />
            <Heart className="w-8 h-8 text-primary fill-primary pulse-heart" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            Built with <Heart className="inline w-4 h-4 text-primary fill-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-1">© {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}

