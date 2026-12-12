import { RouterProvider, useRouter } from '@/lib/router';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LandingPage } from '@/pages/LandingPage';
import { CreateAuctionPage } from '@/pages/CreateAuctionPage';
import { JoinAuctionPage } from '@/pages/JoinAuctionPage';
import { WaitingRoomPage } from '@/pages/WaitingRoomPage';
import { AuctionRoomPage } from '@/pages/AuctionRoomPage';

function Routes() {
  const { path } = useRouter();
  const roomMatch = path.match(/^\/room\/([A-Z0-9]{4,8})(\/live)?$/i);

  if (roomMatch) {
    const code = roomMatch[1].toUpperCase();
    if (roomMatch[2]) return <AuctionRoomPage key={path} roomCode={code.slice(0, 6)} />;
    return <WaitingRoomPage key={path} roomCode={code} />;
  }
  if (path.startsWith('/create')) return <CreateAuctionPage key={path} />;
  if (path.startsWith('/join')) return <JoinAuctionPage key={path} />;
  return <LandingPage key={path} />;
}

export default function App() {
  return (
    <RouterProvider>
      <RouteAwareBoundary />
    </RouterProvider>
  );
}

function RouteAwareBoundary() {
  const { path } = useRouter();
  return (
    <ErrorBoundary resetKey={path}>
      <Routes />
    </ErrorBoundary>
  );
}
