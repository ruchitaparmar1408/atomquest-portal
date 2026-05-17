import { isDevMode } from '../../firebase';

export default function DevModeBanner() {
  if (!isDevMode()) return null;

  return (
    <div className="dev-banner" role="status">
      Demo mode — Firebase disabled. Data is stored in your browser only.
    </div>
  );
}
