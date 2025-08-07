import React from "react";
import styled from "styled-components";
import aboutImg from "../assets/Aboutus.png";

const Aboutus = () => {
    return (
        <Wrapper>
            <Title>About Us</Title>
            <Container>
                <Content>
                    <p>
                        Welcome to our platform where sustainability meets opportunity! Our mission is to encourage people to recycle and donate old clothes in exchange for coins that can be used for rewards.
                    </p>
                    <p>
                        We believe small steps create big change. Join us in making the world cleaner, greener, and more generous—one outfit at a time!
                    </p>
                </Content>
            </Container>
            
            <FeaturesSection>
                <SectionTitle>Benefits</SectionTitle>
                <FeatureCard>
                    <span className="feature-icon">♻️</span>
                    <h3 className="feature-title">Eco-Friendly</h3>
                    <p className="feature-desc">
                        Reduce textile waste and contribute to a sustainable future by giving your old clothes a new purpose.
                    </p>
                </FeatureCard>
                <FeatureCard>
                    <span className="feature-icon gift-icon">🎁</span>
                    <h3 className="feature-title">Instant Rewards</h3>
                    <p className="feature-desc">
                        Get coins, discount coupons, and exclusive merchandise instantly when you exchange your clothes.
                    </p>
                </FeatureCard>
                <FeatureCard>
                    <span className="feature-icon delivery-icon">🚚</span>
                    <h3 className="feature-title">Convenient Pickup</h3>
                    <p className="feature-desc">
                        No hassle! Give your clothes to the same delivery person who brings your online orders.
                    </p>
                </FeatureCard>


            </FeaturesSection>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    width: 100vw;
    height: 100vh; /* Fixed height instead of min-height */
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 0;
    box-sizing: border-box;
    background-color: #F4F8C1;
    overflow-y: auto; /* This will now work properly */
    overflow-x: hidden;
`;

const Title = styled.h1`
    font-family: 'Georgia', serif;
    color: #38883a;
    text-align: center;
    margin-bottom: 2rem;
    font-size: 2.5rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    font-weight: bold;
    flex-shrink: 0; /* Prevent title from shrinking */
    
    @media (max-width: 768px) {
        font-size: 2rem;
        margin-bottom: 1.5rem;
    }
    
    @media (max-width: 480px) {
        font-size: 1.8rem;
        margin-bottom: 1rem;
    }
`;

const Container = styled.div`
    height: 130vh; /* Taller than viewport to trigger scroll */
    width: 100vw;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 0;
    box-sizing: border-box;
    background-image: url(${aboutImg});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: scroll;
    position: relative;
    flex-shrink: 0; /* Prevent container from shrinking */
    
    /* Dark overlay for better text readability */
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1;
    }
`;

const Content = styled.div`
    max-width: 700px;
    padding: 3rem 2rem;
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;

    p {
        font-family: 'Segoe UI', sans-serif;
        font-size: 1.5rem;
        color: #ffffff;
        line-height: 1.6;
        margin-bottom: 1.5rem;
        font-weight: 500;
        text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);
    }

    @media (max-width: 768px) {
        padding: 2rem 1.5rem;

        p {
            font-size: 1rem;
        }
    }

    @media (max-width: 480px) {
        padding: 1.5rem 1rem;

        p {
            font-size: 0.95rem;
            text-align: center;
        }
    }
`;
const FeaturesSection = styled.section`
    width: 90%;
    max-width: 1200px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2.5rem;
    margin: 3rem 0;
`;
const SectionTitle = styled.h2`
    width: 100%;
    text-align: center;
    font-size: 2.5rem;
    font-family: 'Georgia', serif;
    color: #2e7d32;
    margin-bottom: 2rem;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.1);

    @media (max-width: 480px) {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
    }
`;
const FeatureCard = styled.div`
    background-color: white;
    padding: 2rem;
    border-radius: 20px;
    width: 300px;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    text-align: center;
    transition: transform 0.3s;

    &:hover {
        transform: translateY(-8px);
    }

    .feature-icon {
        font-size: 3rem;
        display: block;
        margin-bottom: 1rem;
    }

    /* Trigger animation ONLY on hover of FeatureCard */
    &:hover .delivery-icon {
        animation: driveDelivery 2s ease-in-out 1;
    }

        /* Sparkle burst with pseudo-elements */
    .gift-icon::before,
    .gift-icon::after {
        content: "✨🎀✨";
        position: absolute;
        font-size: 1rem;
        top: -10px;
        left: 50%;
        transform: translateX(-50%) scale(0);
        opacity: 0;
        transition: transform 0.3s, opacity 0.3s;
        z-index: 1;
    }

    &:hover .gift-icon::before,
    &:hover .gift-icon::after {
        transform: translateX(-50%) scale(1.5);
        opacity: 1;
    }
    .feature-title {
        font-size: 1.5rem;
        color: #38883a;
        margin-bottom: 0.75rem;
        font-family: 'Georgia', serif;
    }

    .feature-desc {
        font-size: 1rem;
        font-family: 'Segoe UI', sans-serif;
        color: #333;
        line-height: 1.5;
    }

    @keyframes driveDelivery {
        0% { transform: translateX(0); }
        25% { transform: translateX(15px); }
        50% { transform: translateX(30px); }
        75% { transform: translateX(15px); }
        100% { transform: translateX(0); }
    }
`;




export default Aboutus;