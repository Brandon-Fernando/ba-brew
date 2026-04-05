

const OrderPlacedInfo = ({drinks}) => {

  return(
		<div className="order-placed-info">
			{drinks.map((drink) => {
				const options = drink.options;
			
				return(
				<div key={drink.drinkName} className="drink-placed">
					<div className="order-placed-info-title-subtitle">
						<span className="order-placed-info-title">{drink.drinkName}</span>
						<span>{drink.type}</span>
					</div>
					

					<div className="options-map">
						{Object.entries(options)
							.filter(([_, value]) => value !== null && value !== undefined)
							.map(([key, value]) => (
								<div key={key} className="options">
									<span>
										{key === "coldFoam"
											? value === "None"
												? "No Coldfoam"
												: `${value} Coldfoam`
											: value}
									</span>
								</div>
						))}
						</div>
					</div>
				)
			})}
		</div>
	)
}

export default OrderPlacedInfo;