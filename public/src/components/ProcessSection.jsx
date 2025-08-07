import React from 'react';
import styled from 'styled-components';

const ProcessSectionContainer = styled.section`
  padding: 4rem 2rem;
  background-color: #f8f9fa;
  text-align: center;
`;

const ProcessTitle = styled.h2`
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 3rem;
  position: relative;
  
  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: #38883a;
    margin: 1rem auto;
  }
`;

const ProcessStepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const ProcessStep = styled.div`
  flex: 1;
  min-width: 200px;
  max-width: 250px;
  padding: 2rem 1.5rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-10px);
  }
`;

const StepNumber = styled.div`
  width: 50px;
  height: 50px;
  margin: 0 auto 1.5rem;
  background-color: #38883a;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
`;

const StepTitle = styled.h3`
  font-size: 1.25rem;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const StepDescription = styled.p`
  color: #7f8c8d;
  font-size: 1rem;
  line-height: 1.5;
`;

const ProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: "Order Online",
      description: "Place your order on Myntra, Flipkart, or other partner platforms"
    },
    {
      number: 2,
      title: "Prepare Clothes",
      description: "Gather your old, unused clothes that you want to exchange"
    },
    {
      number: 3,
      title: "Exchange",
      description: "Give your clothes to the delivery person when they arrive"
    },
    {
      number: 4,
      title: "Get Rewards",
      description: "Receive coins, swags, or coupons instantly in your account"
    }
  ];

  return (
    <ProcessSectionContainer className="exchange-process">
      <ProcessTitle className="process-title">How It Works</ProcessTitle>
      <ProcessStepsContainer className="process-steps">
        {steps.map((step) => (
          <ProcessStep key={step.number} className="process-step">
            <StepNumber className="step-number">{step.number}</StepNumber>
            <StepTitle className="step-title">{step.title}</StepTitle>
            <StepDescription className="step-desc">{step.description}</StepDescription>
          </ProcessStep>
        ))}
      </ProcessStepsContainer>
    </ProcessSectionContainer>
  );
};

export default ProcessSection;