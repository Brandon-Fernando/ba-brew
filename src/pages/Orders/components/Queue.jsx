

const Queue = ({count, peopleAhead, currentOrder}) => {
	console.log(peopleAhead)
	

	return(
		<div className="queue-container">
			{Object.entries(peopleAhead).map(([key, value]) => (
				<div key={key} className="person">
					<div className="circle-line">
						<div className="circle-other"/>
						<div className="line-q"/>
					</div>

					<span className="other-user">{value.userName}</span>
				</div>
			))}

			<div className="user-circle">
				<div className="user-circ"/>

				<div className="user-count">
					<span>{currentOrder?.userName}</span>
					<span className="count">{count} order(s) left</span>
				</div>
			</div>
		</div>
	)
}

export default Queue;