import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';

function Message({ title, body }: { title: string; body: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 px-6 text-center">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-white/80">{body}</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-white px-5 py-2 font-semibold text-slate-900"
        >
          Back to the forecast
        </Link>
      </div>
    </main>
  );
}

export function NotFoundPage() {
  return <Message title="Page not found" body="There is no weather here." />;
}

export function RouteErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;
  return <Message title="Something went wrong" body="Reload the page to try again." />;
}
