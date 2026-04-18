import { useState } from "react";
import StarIcon from "./component/StarIcon";
import RatingButton from "./component/RatingButton";
import ThankYou from "./component/ThankYou";

export default function RatingComponent() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#131821] font-[Overpass]">
      <div className="w-[360px] rounded-[28px] p-8 bg-[radial-gradient(ellipse_at_top_left,_#232B3B_0%,_#181E2A_100%)]">

        {!submitted ? (
          <>
            
            <div className="w-12 h-12 rounded-full bg-[#252D3B] flex items-center justify-center mb-7">
              <StarIcon />
            </div>

            <h1 className="text-white text-[26px] font-bold mb-3">
              How did we do?
            </h1>

            <p className="text-[#7B8799] text-sm leading-[1.7] mb-6">
              Please let us know how we did with your support request.
            </p>

            <div className="flex justify-between mb-7">
              {[1, 2, 3, 4, 5].map((num) => (
                <RatingButton
                  key={num}
                  num={num}
                  selected={selected}
                  setSelected={setSelected}
                />
              ))}
            </div>

            <button
              onClick={() => selected !== null && setSubmitted(true)}
              className={`
                w-full py-[14px] rounded-full text-[13px] font-bold tracking-[2px] uppercase
                transition-all duration-200
                ${
                  selected !== null
                    ? "bg-[#FC7614] text-white hover:bg-white hover:text-[#FC7614]"
                    : "bg-[#FC7614] text-white opacity-50 cursor-default"
                }
              `}
            >
              Submit
            </button>
          </>
        ) : (
          <ThankYou selected={selected} />
        )}

      </div>
    </div>
  );
}