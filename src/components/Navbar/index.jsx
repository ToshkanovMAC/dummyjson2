import heartIcon from '../../assets/heart.svg';
import cartIcon from '../../assets/cart.svg';
import logoIcon from '../../assets/logo.svg';
import phoneIcon from '../../assets/phone.svg';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-gray-100 rounded-lg p-4 mx-4 mt-4">
      <div className="flex items-center">
        <img src={logoIcon} alt="Logo" width={170} height={40} />
        <div className="flex items-center ml-[65px] gap-2">
          <img src={phoneIcon} alt="Phone" width={20} height={32} />
          <select className="text-base px-3 py-1 rounded border border-gray-300 bg-white">
            <option>Выбрать модель телефона</option>
          </select>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative">
          <span>
            <img src={heartIcon} alt="Heart" width={28} height={28} />
            <span className="absolute -top-2 -right-2 bg-orange-400 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">2</span>
          </span>
        </div>
        <div className="relative">
          <span>
            <img src={cartIcon} alt="Cart" width={28} height={28} />
            <span className="absolute -top-2 -right-2 bg-orange-400 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">1</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
