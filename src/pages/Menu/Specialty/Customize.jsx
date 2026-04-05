import { useState } from "react";
import { CUSTOMIZE } from "../../../constants/constants";

const OPTION_LABELS = {
  espresso: "Espresso",
  type: "Type",
  milk: "Milk",
  coldFoam: "Cold Foam",
};

const Customize = ({drink, selectedOptions, setSelectedOptions}) => {

	const handleSelect = (category, value) => {
		setSelectedOptions((prev) => {
			const updated = {
				...prev,
				[category]: value,
			};
	
			if (category === "type" && value !== "iced") {
				updated.coldFoam = null;
			}
	
			return updated;
		});
	};


	return(
		<div className="customize-container">
			{Object.entries(drink.options).map(([key, values]) => {
				if(key === "coldFoam" && selectedOptions.type !== "iced") {
					return null;
				}

				return(
					<div key={key} className="customize">
						<span className="option-label">{OPTION_LABELS[key]}</span>

						<div className="customize-list">
							{values.map((value) => (
								<div 
									key={value}
									className="customize-button"
									onClick={() => handleSelect(key, value)}
								>
									<span>{value}</span>

									<div className={`radio ${selectedOptions[key] === value ? "active" : ""}`}/>
								</div>
							))}
						</div>
					</div>
				)
			})}
		</div>
	)
}

export default Customize;