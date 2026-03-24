import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] text-center px-4">
      <div className="flex flex-col items-center gap-3">
        <span className="text-7xl font-black bg-gradient-to-br from-primary via-primary-container to-secondary-fixed-dim bg-clip-text text-transparent leading-none">
          404
        </span>
        <h1 className="font-headline text-xl font-bold text-on-surface">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-sm text-on-surface-variant max-w-[300px]">
          요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
        </p>
        <Link
          to="/"
          className="mt-2 bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm font-semibold active:scale-95 transition-transform"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
