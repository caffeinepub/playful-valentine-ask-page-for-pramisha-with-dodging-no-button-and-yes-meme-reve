import { useState, useCallback, useRef } from 'react';

const CONFIRMATION_MESSAGES = [
  "Are you sure? 🤔",
  "Really? Think about it... 💭",
  "You don't mean that, do you? 🥺",
  "Maybe reconsider? 💕",
  "Are you absolutely certain? 🤷",
  "Give it another thought? 💖",
  "Is that your final answer? 😊",
  "You might regret this... 💔",
  "One more chance to change your mind? 🌟",
  "Seriously though? 😅",
  "Don't you want to say yes instead? 💝",
  "Think carefully now... 🎯",
  "Are you really, really sure? 💫",
  "Last chance to reconsider! 😄",
  "Come on, you know you want to say yes! 💗"
];

interface Position {
  x: number;
  y: number;
}

export function useDodgingButton() {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [message, setMessage] = useState('');
  const messageIndexRef = useRef(0);
  const previousPositionRef = useRef<Position>({ x: 0, y: 0 });

  const getRandomPosition = useCallback((currentPos: Position): Position => {
    const padding = 100; // Padding from edges
    const buttonWidth = 192; // Approximate button width (w-48)
    const buttonHeight = 64; // Approximate button height (h-16)
    const minMovement = 150; // Minimum distance to move
    
    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;
    
    let newPos: Position;
    let attempts = 0;
    const maxAttempts = 20;
    
    // Keep trying until we get a position far enough from current position
    do {
      const x = Math.max(padding, Math.random() * maxX);
      const y = Math.max(padding, Math.random() * maxY);
      newPos = { x, y };
      
      const distance = Math.sqrt(
        Math.pow(newPos.x - currentPos.x, 2) + 
        Math.pow(newPos.y - currentPos.y, 2)
      );
      
      if (distance >= minMovement || attempts >= maxAttempts) {
        break;
      }
      attempts++;
    } while (attempts < maxAttempts);
    
    return newPos;
  }, []);

  const handleDodge = useCallback(() => {
    // Use ref to avoid stale closure issues
    const currentPos = previousPositionRef.current;
    const newPosition = getRandomPosition(currentPos);
    
    setPosition(newPosition);
    previousPositionRef.current = newPosition;
    
    // Cycle through messages using ref
    const newIndex = messageIndexRef.current % CONFIRMATION_MESSAGES.length;
    setMessage(CONFIRMATION_MESSAGES[newIndex]);
    messageIndexRef.current += 1;
  }, [getRandomPosition]);

  return {
    position,
    message,
    handleDodge,
  };
}
