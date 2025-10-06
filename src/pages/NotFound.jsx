import { Home, ArrowLeft, Search } from 'lucide-react';

function NotFoundPage() {
  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4" style={{margin:'-1rem'}}>
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
              404
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-8"></div>
          </div>

          <h2 className="text-4xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-xl text-slate-400 mb-12">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/"
              className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
            >
              <Home className="w-5 h-5" />
              Go Home
            </a>

            <button
              onClick={() => window.history.back()}
              className="group flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </button>
          </div>

          <div className="mt-16 p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700">
            <Search className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">
              If you think this is a mistake, please contact support or check the URL for typos.
            </p>
          </div>
        </div>
      </div>
  );
}

export default NotFoundPage;
