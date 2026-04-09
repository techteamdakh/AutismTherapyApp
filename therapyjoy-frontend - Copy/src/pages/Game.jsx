import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Button from '../components/Button';

const DIFFICULTIES = [
  { key: 'Easy', hint: 'Start small, build confidence', icon: 'sparkles' },
  { key: 'Medium', hint: 'More patterns, faster feedback', icon: 'heart' },
  { key: 'Challenge', hint: 'Focus under pressure', icon: 'shield' },
];

export default function Game() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [difficultyKey, setDifficultyKey] = useState('Easy');

  const difficulty = useMemo(
    () => DIFFICULTIES.find((d) => d.key === difficultyKey) || DIFFICULTIES[0],
    [difficultyKey]
  );

  if (!currentUser) {
    return (
      <div className="hero">
        <div className="hero-title" style={{ textAlign: 'center' }}>
          Login to start the game
        </div>
        <div className="hero-subtitle" style={{ textAlign: 'center' }}>
          Build emotional recognition with short, supportive sessions.
        </div>
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Button
            text="Login"
            icon="login"
            onClick={() => navigate('/login')}
            variant="primary"
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-title">Emotional Recognition Game</div>
            <div className="hero-subtitle">
              Pick a difficulty and begin a calm practice session. (Demo UI)
            </div>
            <div className="hero-actions">
              <Button
                text="Back to Home"
                icon="home"
                variant="ghost"
                onClick={() => navigate('/')}
              />
            </div>
          </div>
          <div className="hero-side">
            <span className="badge badge-primary">
              <Icon name="play" size={16} />
              Ready to Start
            </span>
            <span className="badge badge-good">
              <Icon name="heart" size={16} />
              Mood Aware
            </span>
            <span
              className="badge"
              style={{ borderColor: 'rgba(6,182,212,0.25)', color: 'rgba(6,182,212,0.95)' }}
            >
              <Icon name="sparkles" size={16} />
              Gentle Feedback
            </span>
          </div>
        </div>
      </section>

      <div className="grid-features">
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="feature-card">
            <div className="feature-header">
              <span className="feature-icon">
                <Icon name="sparkles" size={20} />
              </span>
              <div>
                <div className="feature-title">Choose Difficulty</div>
                <div className="muted">Your selection affects pacing and feedback</div>
              </div>
            </div>

            <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {DIFFICULTIES.map((d) => {
                const active = d.key === difficultyKey;
                return (
                  <button
                    key={d.key}
                    type="button"
                    className={`btn ${active ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setDifficultyKey(d.key)}
                    style={{ padding: '10px 14px' }}
                    aria-pressed={active}
                  >
                    <Icon name={d.icon} size={18} />
                    {d.key}
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 14 }}>
              <span className="badge badge-primary">
                <Icon name="sparkles" size={16} />
                {difficulty.key}
              </span>
              <div className="muted" style={{ marginTop: 8 }}>
                {difficulty.hint}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="feature-card">
            <div className="feature-header">
              <span
                className="feature-icon"
                style={{
                  background: 'rgba(34, 197, 94, 0.12)',
                  borderColor: 'rgba(34, 197, 94, 0.18)',
                  color: 'rgba(21, 128, 61, 0.95)',
                }}
              >
                <Icon name="shield" size={20} />
              </span>
              <div>
                <div className="feature-title">Practice Flow</div>
                <div className="muted">A calm, step-by-step session</div>
              </div>
            </div>

            <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
              <div className="progress-item" style={{ background: 'rgba(255,255,255,0.55)' }}>
                <div className="feature-title" style={{ fontSize: 15 }}>1. Notice</div>
                <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Look at a mood cue and name what you notice.
                </div>
              </div>
              <div className="progress-item" style={{ background: 'rgba(255,255,255,0.55)' }}>
                <div className="feature-title" style={{ fontSize: 15 }}>2. Respond</div>
                <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Choose the best match with gentle feedback.
                </div>
              </div>
              <div className="progress-item" style={{ background: 'rgba(255,255,255,0.55)' }}>
                <div className="feature-title" style={{ fontSize: 15 }}>3. Reflect</div>
                <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Track progress and try again tomorrow.
                </div>
              </div>
            </div>

            <div className="hero-actions" style={{ marginTop: 16 }}>
              <Button
                text="Start Practice"
                icon="play"
                variant="primary"
                onClick={() => alert(`Demo: Starting ${difficulty.key} practice`)}
              />
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

