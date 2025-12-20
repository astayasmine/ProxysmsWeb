"use client";
export function getAvatarColor(seed: string): string {
const colors = [
    "#9C27B0",
    "#4CAF50", 
    "#FF9800", 
    "#E91E63", 
    "#FFEB3B", 
    "#F44336", 
    "#2196F3", 
    "#00BCD4", 
  ];
  
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
  
    return colors[Math.abs(hash) % colors.length];
  }
  
 