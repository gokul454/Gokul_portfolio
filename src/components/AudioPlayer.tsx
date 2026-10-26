import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Settings2, Sparkles, X } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import './AudioPlayer.css';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.4);
  const [preset, setPreset] = useState<'deep-ambient' | 'warm-lofi' | 'cosmic-chimes'>('warm-lofi');
  const [uiEffects, setUiEffects] = useState<boolean>(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  // Sync state
  useEffect(() => {
    setIsPlaying(audioEngine.getIsPlaying());
    setVolume(audioEngine.getVolume());
    setPreset(audioEngine.getPreset());
    setUiEffects(audioEngine.areSoundEffectsEnabled());

    // Optional subtle global interaction listener for UI micro-sounds
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, select, textarea, .feature-card, .tool-card')) {
        audioEngine.playClickSound();
      }
    };

    const handleGlobalHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, .feature-card, .tool-card, .project-card, .nav-link')) {
        audioEngine.playHoverSound();
      }
    };

    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('mouseover', handleGlobalHover);

    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('mouseover', handleGlobalHover);
      audioEngine.stopAmbient();
    };
  }, []);

  const handleTogglePlay = () => {
    setHasInteracted(true);
    const active = audioEngine.toggleAmbient();
    setIsPlaying(active);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioEngine.setVolume(val);
  };

  const handlePresetSelect = (newPreset: 'deep-ambient' | 'warm-lofi' | 'cosmic-chimes') => {
    setPreset(newPreset);
    audioEngine.setPreset(newPreset);
  };

  const handleToggleUiEffects = () => {
    const nextState = !uiEffects;
    setUiEffects(nextState);
    audioEngine.toggleSoundEffects(nextState);
    if (nextState) {
      audioEngine.playClickSound();
    }
  };

  return (
    <div className="audio-player-container" aria-label="Audio Controls">
      {/* Expanded Control Modal / Drawer */}
      {isExpanded && (
        <div className="audio-expanded-panel">
          <div className="audio-panel-header">
            <div className="audio-panel-title">
              <Sparkles size={16} className="audio-accent-icon" />
              <span>Audio & Soundscape</span>
            </div>
            <button
              className="audio-close-btn"
              onClick={() => setIsExpanded(false)}
              aria-label="Close Settings"
            >
              <X size={16} />
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="audio-panel-section">
            <label className="audio-section-label">Soundscape Theme</label>
            <div className="audio-preset-grid">
              <button
                className={`preset-btn ${preset === 'warm-lofi' ? 'active' : ''}`}
                onClick={() => handlePresetSelect('warm-lofi')}
              >
                Warm Lo-Fi
              </button>
              <button
                className={`preset-btn ${preset === 'deep-ambient' ? 'active' : ''}`}
                onClick={() => handlePresetSelect('deep-ambient')}
              >
                Deep Ambient
              </button>
              <button
                className={`preset-btn ${preset === 'cosmic-chimes' ? 'active' : ''}`}
                onClick={() => handlePresetSelect('cosmic-chimes')}
              >
                Zen Chimes
              </button>
            </div>
          </div>

          {/* Volume Slider */}
          <div className="audio-panel-section">
            <div className="audio-slider-row">
              <label className="audio-section-label">Volume</label>
              <span className="audio-volume-badge">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="audio-range-slider"
              aria-label="Volume Slider"
            />
          </div>

          {/* UI Feedback Toggle */}
          <div className="audio-panel-section audio-toggle-row">
            <div>
              <div className="toggle-label-title">Tactile UI Audio</div>
              <div className="toggle-label-desc">Subtle micro-sounds on clicks and hovers</div>
            </div>
            <button
              className={`toggle-switch-btn ${uiEffects ? 'on' : 'off'}`}
              onClick={handleToggleUiEffects}
              aria-label="Toggle UI Audio"
            >
              <span className="toggle-knob" />
            </button>
          </div>
        </div>
      )}

      {/* Main Floating Pill Widget */}
      <div className={`audio-pill-bar ${isPlaying ? 'playing' : ''}`}>
        {/* Animated Equalizer Waves */}
        <button
          className="audio-play-toggle-btn"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause Ambient Audio' : 'Play Ambient Audio'}
          title={isPlaying ? 'Pause Sound' : 'Play Sound'}
        >
          <div className={`audio-equalizer ${isPlaying ? 'active' : ''}`}>
            <span className="eq-bar bar-1" />
            <span className="eq-bar bar-2" />
            <span className="eq-bar bar-3" />
            <span className="eq-bar bar-4" />
          </div>

          <div className="audio-status-text">
            <span className="audio-label">{isPlaying ? 'SOUND ON' : 'SOUND OFF'}</span>
            <span className="audio-sublabel">
              {isPlaying ? preset.replace('-', ' ') : (hasInteracted ? 'Click to play' : 'Ambient sound')}
            </span>
          </div>

          <div className="audio-icon-wrapper">
            {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </div>
        </button>

        {/* Settings button to expand options */}
        <button
          className={`audio-settings-trigger ${isExpanded ? 'active' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Audio Settings"
          title="Sound Options"
        >
          <Settings2 size={16} />
        </button>
      </div>
    </div>
  );
};
