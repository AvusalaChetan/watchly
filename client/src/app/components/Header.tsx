import { LuSearch } from 'react-icons/lu'
import Logo from '../../shared/ui/Logo'
import { FaTh } from "react-icons/fa";
import Button from '../../shared/ui/components/Button';
import { useAppSelector } from '../store/hooks/storeHookes';
const Header = () => {
    const {user} = useAppSelector(s=>s.auth)
  return (
    <header className="flex h-16 items-center justify-center border-b border-(--border) bg-(--bg) px-4">
        <Logo />
        <div>
          <LuSearch/>
        <FaTh/>
        </div>
            <header className="border flex">
                  <p className="capitalize">Hello, {user?.name} </p>
                  <div>
                    <Button>wt</Button>
                  </div>
                </header>
    </header>
  )
}

export default Header