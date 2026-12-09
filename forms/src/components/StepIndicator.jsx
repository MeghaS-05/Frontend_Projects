function StepIndicator({currentStep}){
    const steps=[
        'Personal','Account','Additional','Review'
    ];

    return(
        <div className="step-indicator">
            {steps.map((step,index)=>(
                <div key={step} className={`step ${currentStep>=index+1?'active':''}`}>
                    <div className="step-number">{index+1}</div>
                    <span>{step}</span>
                </div>
            ))}
        </div>
    );
}

export default StepIndicator;
