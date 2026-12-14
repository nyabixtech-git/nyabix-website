import { company } from '../data/content';
import './PhoneSwap.css';

// Keeps the start of the number still and alternates only the bracket part.
export default function PhoneSwap() {
  const [prefix, word] = company.phone.split(/[()]/);
  const [, digits] = company.phoneDigits.split(/[()]/);
  return (
    <span className="phone-num">
      {prefix}
      <span className="phone-swap">
        <span>({word})</span>
        <span>({digits})</span>
      </span>
    </span>
  );
}
