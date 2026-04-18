export default function RatingButton({ num, selected, setSelected }) {
  return (
    <button
      onClick={() => setSelected(num)}
      className={`
        w-[50px] h-[50px] rounded-full font-bold text-[15px]
        transition-all duration-150
        ${
          selected === num
            ? "bg-[#7B8799] text-white"
            : "bg-[#252D3B] text-[#7B8799] hover:bg-[#FC7614] hover:text-white"
        }
      `}
    >
      {num}
    </button>
  );
}