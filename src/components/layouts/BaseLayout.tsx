import { Outlet } from 'react-router';
import Header from '@/components/shared/Header';

const BaseLayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  )
}

export default BaseLayout
