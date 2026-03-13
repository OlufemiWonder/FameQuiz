import React from "react";
import OptionButton from "../atoms/OptionButton";

const OptionsGrid = ({
  options,
  selectedOption,
  onSelect,
  isRevealed,
  correctOption,
}) => {
  return (
    <div className="grid grid-cols-1 gap-3">
      {options.map((opt) => {
        const optId = opt.id?.toLowerCase();
        const correctId = correctOption?.toLowerCase();
        
        return (
          <OptionButton
            key={opt.id}
            id={opt.id}
            text={opt.text}
            isSelected={selectedOption?.toLowerCase() === optId}
            isCorrect={optId === correctId}
            isWrong={
              selectedOption?.toLowerCase() === optId && optId !== correctId
            }
            isRevealed={isRevealed}
            onClick={() => onSelect(optId)}
          />
        );
      })}
    </div>
  );
};

export default OptionsGrid;
