import GitHubCalendar from 'react-github-calendar';
import { profile } from '../../data/identity.js';
import { useTheme } from '../../hooks/useTheme.js';
import styles from './About.module.css';

const USERNAME = profile('github').handle.replace(/^@/, '');

export default function Github() {
  const { theme } = useTheme();
  return (
    <div className={`${styles.github} reveal`}>
      <h2 className={styles.heading}>
        Days I <strong className={styles.accent}>Code</strong>
      </h2>
      <GitHubCalendar
        username={USERNAME}
        blockSize={15}
        blockMargin={5}
        colorScheme={theme}
        fontSize={16}
      />
    </div>
  );
}
