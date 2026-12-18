import React from 'react';
import MainApp from './MainApp';

export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorInfo: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorInfo: String(error) };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 bg-rose-500 text-white min-h-screen font-sans">
          <h1 className="text-3xl font-black">⚠️ Aplikasi Mengalami Crash Server (V15.0 Master)</h1>
          <p className="mt-2 text-lg">Layar putih berhasil dihindari! Detail error:</p>
          <pre className="bg-black/30 p-5 rounded-xl mt-5 whitespace-pre-wrap font-bold">
            {this.state.errorInfo}
          </pre>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload(true);
            }}
            className="mt-5 px-5 py-3 rounded-xl bg-white text-rose-600 font-bold cursor-pointer"
          >
            Hapus Cache &amp; Muat Ulang
          </button>
        </div>
      );
    }
    return <MainApp />;
  }
}