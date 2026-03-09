'use client';
import React, { useState, useEffect } from 'react';

export default function GitHubStatsCard() {
  const username = 'itsgeorgema';
  const [cacheKey, setCacheKey] = useState('');
  const [imgError, setImgError] = useState(false);

  // Generate a cache key that changes every 6 hours
  useEffect(() => {
    const generateCacheKey = () => {
      const now = new Date();
      // Cache key changes every 6 hours
      const sixHourBlock = Math.floor(now.getTime() / (1000 * 60 * 60 * 6));
      setCacheKey(sixHourBlock.toString());
    };
    
    generateCacheKey();
    // Update every hour in case user keeps page open
    const interval = setInterval(generateCacheKey, 1000 * 60 * 60);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl overflow-hidden border border-purple-400/40 hover:border-purple-400 transition-colors"
      aria-label="View GitHub profile"
    >
      {/* Fixed height container to align with Spotify embed */}
      <div
        style={{ height: '150px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(26, 26, 26)', overflow: 'hidden' }}
      >
        {imgError ? (
          <div className="text-center p-4">
            <p className="text-purple-400 font-semibold">@{username}</p>
            <p className="text-sm text-gray-400 mt-1">View GitHub Profile</p>
          </div>
        ) : (
          <img
            src={`https://github-readme-stats-fast.vercel.app/api?username=${username}&show_icons=true&hide_rank=false&hide=issues&theme=github_dark&title_color=A78BFA&icon_color=A78BFA&text_color=E5E7EB&bg_color=00000000&hide_border=true&cache_seconds=21600&t=${cacheKey}`}
            alt="GitHub stats"
            style={{ display: 'block', maxHeight: '200px', width: '100%', objectFit: 'contain' }}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
      </div>
    </a>
  );
}


