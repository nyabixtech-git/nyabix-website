import { company } from '../data/content';
import './PhoneSwap.css';

// Keeps the matching start of the number still and alternates only the ending.
export default function PhoneSwap() {
  let i = 0;
  while (
    i < company.phone.length &&
    i < company.phoneDigits.length &&
    company.phone[i] === company.phoneDigits[i]
  ) {
    i += 1;
  }
  const prefix = company.phone.slice(0, i);
  const word = company.phone.slice(i);
  const digits = company.phoneDigits.slice(i);

  return (
    <span className="phone-num">
      {prefix}
      <span className="phone-swap">
        <span>{word}</span>
        <span>{digits}</span>
      </span>
    </span>
  );
}
