export default function ThankYou({ selected }) {
  return (
    <div className="text-center">
      <div className="w-[144px] h-[96px] mx-auto mb-8 flex items-center justify-center">
        <svg width="144" height="96" viewBox="0 0 144 96" fill="none">
          <ellipse cx="72" cy="76" rx="72" ry="20" fill="#252D3B" />
          <circle cx="72" cy="44" r="40" fill="#252D3B" />
          <path
            d="M72 24L76.6 37.2H90.5L79.5 45.2L84.1 58.4L72 50.3L59.9 58.4L64.5 45.2L53.5 37.2H67.4L72 24Z"
            fill="#FC7614"
          />
        </svg>
      </div>

      <div className="inline-block bg-[#252D3B] text-[#FC7614] px-5 py-[6px] rounded-full text-sm mb-7">
        You selected {selected} out of 5
      </div>

      <h2 className="text-white text-[26px] font-bold mb-3">
        Thank you!
      </h2>

      <p className="text-[#7B8799] text-sm leading-[1.7]">
        We appreciate you taking the time to give a rating. If you ever
        need more support, don't hesitate to get in touch!
      </p>
    </div>
  );
}