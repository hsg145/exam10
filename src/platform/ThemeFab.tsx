import { Icon } from '../lib/icons';
import { useTheme } from '../lib/router';

export function ThemeFab() {
  const [theme, toggle] = useTheme();
  return (
    <button
      type="button"
      className="theme-fab"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
      title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );
}
