<<<<<<< HEAD
import './Loader.css';

export default function Loader({ size = 'md', fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className={`loader loader-${size}`}></div>
      </div>
    );
  }

  return <div className={`loader loader-${size}`}></div>;
}
=======
import './Loader.css';

export default function Loader({ size = 'md', fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className={`loader loader-${size}`}></div>
      </div>
    );
  }

  return <div className={`loader loader-${size}`}></div>;
}
>>>>>>> rk
