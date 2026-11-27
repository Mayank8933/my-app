'use client';

import { useFormStatus } from 'react-dom';

export default function SubmitButton({ text = "Submit", loadingText = "Submitting..." }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-[30px] h-[45px] w-full rounded-[9px] bg-gradient-to-r from-[#0c998c] to-[#087c73] text-[16px] font-bold text-white shadow-sm transition hover:brightness-95 active:scale-[0.99]"
    >
      {pending ? loadingText : text}
    </button>
  );
}
