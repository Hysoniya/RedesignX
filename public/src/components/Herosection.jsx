import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { FaRecycle, FaCoins, FaLeaf, FaHeart, FaArrowDown } from 'react-icons/fa';
import bgImage from '../assets/image01.avif';

// Animations
const fadeInUp = keyframes`
    from { opacity: 0; transform: translateY(50px); }
    to { opacity: 1; transform: translateY(0); }
`;
const float = keyframes`
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
`;
const shimmer = keyframes`
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
`;
const bounce = keyframes`
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
`;

// Styled components
const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start; /* Align children to the left */
    justify-content: center;
    min-height: 80vh;
    padding: 80px 0 60px 0;
    background: url(${bgImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    position: relative;
    overflow: hidden;
`;

// Floating icons remain unchanged
const FloatingElements = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: hidden;
    z-index: 1;
`;
const FloatingIcon = styled.div`
    position: absolute;
    font-size: 2rem;
    color: rgba(56, 136, 58, 0.15);
    animation: ${float} 6s ease-in-out infinite;
    &:nth-child(1) { top: 20%; left: 10%; animation-delay: 0s; }
    &:nth-child(2) { top: 60%; right: 15%; animation-delay: 2s; }
    &:nth-child(3) { bottom: 30%; left: 20%; animation-delay: 4s; }
    &:nth-child(4) { top: 40%; right: 30%; animation-delay: 1s; }
`;

// Here's the key: this wrapper is left-aligned with a max-width and nice padding
const ContentWrapper = styled.div`
    position: relative;
    z-index: 3;
    max-width: 900px;
    width: 100%;
    margin-left: 5vw; /* Shift content toward the left side */
    margin-right: auto;
    text-align: left;

    @media (max-width: 768px) {
        margin-left: 5vw;
        margin-right: 5vw;
        max-width: 98vw;
    }
`;

const Title = styled.h1`
    font-family: 'Arial', sans-serif;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    font-weight: 700;
    margin-bottom: 30px;
    background: linear-gradient(
        135deg,
        #38883a 0%,
        #2d6b2f 25%,
        #38883a 50%,
        #4a9a4c 75%,
        #38883a 100%
    );
    background-size: 400% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${shimmer} 3s ease-in-out infinite, ${fadeInUp} 1s ease-out;
    text-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    line-height: 1.2;
    filter: drop-shadow(0 2px 4px rgba(255, 255, 255, 0.3));
    text-align: left;
`;

const Subtitle = styled.h2`
    font-family: 'Arial', sans-serif;
    font-size: clamp(1.2rem, 3vw, 1.6rem);
    font-weight: 500;
    color: #2d6b2f;
    max-width: 700px;
    margin: 0 0 40px 0;
    line-height: 1.6;
    animation: ${fadeInUp} 1s ease-out 0.3s both;
    text-shadow: 0 2px 4px rgba(255, 255, 255, 0.8);
    background: rgba(255, 255, 255, 0.1);
    padding: 15px 25px;
    border-radius: 15px;
    backdrop-filter: blur(5px);
    text-align: left;
`;

const FeatureCards = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
    margin: 60px 0 40px;
    animation: ${fadeInUp} 1s ease-out 0.6s both;
`;

const FeatureCard = styled.div`
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 30px 20px;
    border: 2px solid rgba(56, 136, 58, 0.2);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    position: relative;
    overflow: hidden;
    &:hover {
        transform: translateY(-10px) scale(1.02);
        box-shadow: 0 20px 40px rgba(56, 136, 58, 0.3);
        border-color: rgba(56, 136, 58, 0.4);
        background: rgba(255,255,255,0.95);
    }
`;

const FeatureIcon = styled.div`
    font-size: 3rem;
    color: #38883a;
    margin-bottom: 20px;
    animation: ${float} 4s ease-in-out infinite;
    ${FeatureCard}:hover & {
        animation: ${bounce} 1s ease-in-out;
    }
`;

const FeatureTitle = styled.h3`
    font-size: 1.3rem;
    font-weight: 600;
    color: #2d6b2f;
    margin-bottom: 10px;
`;

const FeatureText = styled.p`
    font-size: 1rem;
    color: #4a4a4a;
    line-height: 1.5;
`;

const CTASection = styled.div`
    margin-top: 50px;
    animation: ${fadeInUp} 1s ease-out 0.9s both;
`;

const CTAButton = styled.button`
    background: linear-gradient(135deg, #38883a 0%, #4a9a4c 100%);
    color: white;
    border: none;
    padding: 18px 40px;
    font-size: 1.2rem;
    font-weight: 600;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 8px 25px rgba(56, 136, 58, 0.3);
    position: relative;
    overflow: hidden;
    margin-bottom: 30px;
    &:hover {
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 15px 35px rgba(56, 136, 58, 0.4);
        background: linear-gradient(135deg, #4a9a4c 0%, #38883a 100%);
    }
    &:active {
        transform: translateY(-1px) scale(1.02);
    }
`;

const ScrollIndicator = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    color: #38883a;
    font-size: 0.9rem;
    font-weight: 500;
    animation: ${bounce} 2s infinite;
    cursor: pointer;
    transition: all 0.3s ease;
    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);
    &:hover {
        color: #2d6b2f;
        transform: scale(1.1);
    }
`;

function HeroSection() {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { setIsVisible(true); }, []);
    const scrollToNext = () => {
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };
    return (
        <Container>
            <FloatingElements>
                <FloatingIcon><FaRecycle /></FloatingIcon>
                <FloatingIcon><FaLeaf /></FloatingIcon>
                <FloatingIcon><FaCoins /></FloatingIcon>
                <FloatingIcon><FaHeart /></FloatingIcon>
            </FloatingElements>
            <ContentWrapper>
                <Title>Declutter, Donate, Earn!</Title>
                <Subtitle>
                    Turn your old clothes into treasure and get rewarded with coins. 
                    Sustainability starts with you!
                </Subtitle>
                <FeatureCards>
                    <FeatureCard>
                        <FeatureIcon><FaRecycle /></FeatureIcon>
                        <FeatureTitle>Recycle Smart</FeatureTitle>
                        <FeatureText>Give your old clothes a new life while reducing waste</FeatureText>
                    </FeatureCard>
                    <FeatureCard>
                        <FeatureIcon><FaCoins /></FeatureIcon>
                        <FeatureTitle>Earn Rewards</FeatureTitle>
                        <FeatureText>Get coins for every item you donate and shop sustainably</FeatureText>
                    </FeatureCard>
                    <FeatureCard>
                        <FeatureIcon><FaLeaf /></FeatureIcon>
                        <FeatureTitle>Go Green</FeatureTitle>
                        <FeatureText>Join the sustainable fashion movement and make a difference</FeatureText>
                    </FeatureCard>
                </FeatureCards>
                <CTASection>
                    <CTAButton onClick={() => console.log('Start Journey')}>Start Your Eco Journey</CTAButton>
                    <ScrollIndicator onClick={scrollToNext}>
                        <span>Discover More</span>
                        <FaArrowDown />
                    </ScrollIndicator>
                </CTASection>
            </ContentWrapper>
        </Container>
    );
}

export default HeroSection;
