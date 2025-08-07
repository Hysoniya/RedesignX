import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { 
    FaCoins, 
    FaTshirt, 
    FaTicketAlt, 
    FaTrophy, 
    FaGift,
    FaStar,
    FaMedal,
    FaCrown
} from 'react-icons/fa';

// Animations
const fadeInUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(50px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

const float = keyframes`
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-10px) rotate(5deg); }
`;

const pulse = keyframes`
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
`;

const glowRotate = keyframes`
    0% { box-shadow: 0 0 20px rgba(44, 85, 48, 0.3); }
    25% { box-shadow: 0 0 30px rgba(240, 243, 55, 0.4); }
    50% { box-shadow: 0 0 25px rgba(26, 77, 58, 0.35); }
    75% { box-shadow: 0 0 35px rgba(240, 243, 55, 0.3); }
    100% { box-shadow: 0 0 20px rgba(44, 85, 48, 0.3); }
`;

const Container = styled.section`
    margin: 80px 0;
    padding: 60px 40px;
    background: linear-gradient(135deg, 
        rgba(244, 248, 193, 0.7) 0%, 
        rgba(255, 255, 255, 0.8) 50%, 
        rgba(244, 248, 193, 0.7) 100%
    );
    position: relative;
    overflow: hidden;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: 
            radial-gradient(circle at 20% 20%, rgba(44, 85, 48, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(240, 243, 55, 0.05) 0%, transparent 50%);
        pointer-events: none;
    }
`;

const Title = styled.h2`
    text-align: center;
    font-size: clamp(2.2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: 20px;
    background: linear-gradient(
        135deg,
        #2c5530 0%,
        #1a4d3a 50%,
        #0f4c29 100%
    );
    background-size: 200% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${shimmer} 3s ease-in-out infinite, ${fadeInUp} 1s ease-out;
    position: relative;
    
    &::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 100px;
        height: 4px;
        background: linear-gradient(90deg, #2c5530, #240, #2c5530);
        border-radius: 2px;
    }
`;

const Subtitle = styled.p`
    text-align: center;
    font-size: 1.2rem;
    color: #4a6741;
    margin-bottom: 50px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
    animation: ${fadeInUp} 1s ease-out 0.3s both;
`;

const RewardsGrid = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    max-width: 1200px;
    margin: 0 auto;
    animation: ${fadeInUp} 1s ease-out 0.6s both;
    flex-wrap: wrap;
    
    @media (max-width: 768px) {
        flex-direction: column;
        gap: 30px;
    }
`;

const RewardItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px 20px;
    position: relative;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    min-width: 200px;
    
    &::before {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 4px;
        background: linear-gradient(90deg, #2c5530, rgb(240, 243, 55), #2c5530);
        border-radius: 2px;
        transition: width 0.4s ease;
    }
    
    &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 0;
        height: 0;
        background: radial-gradient(circle, rgba(240, 243, 55, 0.1) 0%, transparent 70%);
        border-radius: 50%;
        transition: all 0.5s ease;
        z-index: -1;
    }
    
    &:hover {
        transform: translateY(-10px) scale(1.05);
    }
    
    &:hover::before {
        width: 120px;
    }
    
    &:hover::after {
        width: 200px;
        height: 200px;
    }
    
    &:nth-child(1) {
        animation-delay: 0.1s;
    }
    
    &:nth-child(2) {
        animation-delay: 0.2s;
    }
    
    &:nth-child(3) {
        animation-delay: 0.3s;
    }
    
    &:nth-child(4) {
        animation-delay: 0.4s;
    }
`;

const RewardIconWrapper = styled.div`
    width: 100px;
    height: 100px;
    margin: 0 auto 20px;
    background: linear-gradient(135deg, #2c5530, #1a4d3a);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 
        0 10px 30px rgba(44, 85, 48, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    
    &::before {
        content: '';
        position: absolute;
        inset: -5px;
        background: linear-gradient(45deg, 
            transparent, 
            rgba(240, 243, 55, 0.4), 
            transparent, 
            rgba(240, 243, 55, 0.4), 
            transparent
        );
        background-size: 400% 400%;
        border-radius: 50%;
        z-index: -1;
        opacity: 0;
        animation: ${shimmer} 3s ease-in-out infinite;
        transition: opacity 0.3s;
    }
    
    &::after {
        content: '';
        position: absolute;
        inset: 3px;
        background: linear-gradient(135deg, 
            rgba(255, 255, 255, 0.1), 
            rgba(255, 255, 255, 0.05)
        );
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    ${RewardItem}:hover & {
        transform: scale(1.2) rotateY(180deg);
        box-shadow: 
            0 20px 40px rgba(240, 243, 55, 0.4),
            0 0 50px rgba(240, 243, 55, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }
    
    ${RewardItem}:hover &::before {
        opacity: 1;
    }
    
    ${RewardItem}:hover &::after {
        background: linear-gradient(135deg, 
            rgba(240, 243, 55, 0.2), 
            rgba(240, 243, 55, 0.1)
        );
    }
`;

const RewardIcon = styled.div`
    font-size: 2.8rem;
    color: #F4F8C1;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    transform-style: preserve-3d;
    
    ${RewardItem}:hover & {
        color: rgb(240, 243, 55);
        filter: drop-shadow(0 0 20px rgba(240, 243, 55, 0.8));
        transform: rotateY(180deg) scale(1.1);
        animation: ${pulse} 1.5s ease-in-out infinite;
    }
`;

const RewardName = styled.div`
    font-weight: 700;
    font-size: 1.4rem;
    color: #2c5530;
    margin-bottom: 8px;
    transition: all 0.4s ease;
    text-align: center;
    
    ${RewardItem}:hover & {
        color: #1a4d3a;
        transform: scale(1.1);
        text-shadow: 0 2px 8px rgba(44, 85, 48, 0.3);
    }
`;

const RewardDescription = styled.p`
    font-size: 1rem;
    color: #6b7660;
    line-height: 1.6;
    transition: all 0.4s ease;
    text-align: center;
    max-width: 220px;
    opacity: 0.8;
    
    ${RewardItem}:hover & {
        color: #4a6741;
        opacity: 1;
        transform: translateY(-2px);
    }
`;

const ValueBadge = styled.div`
    position: absolute;
    top: -15px;
    right: -15px;
    background: linear-gradient(135deg, rgb(240, 243, 55), rgb(220, 223, 35));
    color: #2c5530;
    padding: 8px 15px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 700;
    box-shadow: 
        0 5px 15px rgba(240, 243, 55, 0.4),
        0 0 20px rgba(240, 243, 55, 0.2);
    opacity: 0;
    transform: scale(0.5) rotate(-10deg);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 10;
    
    &::before {
        content: '';
        position: absolute;
        inset: -2px;
        background: linear-gradient(45deg, 
            rgba(240, 243, 55, 0.8), 
            rgba(220, 223, 35, 0.8)
        );
        border-radius: 20px;
        z-index: -1;
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    ${RewardItem}:hover & {
        opacity: 1;
        transform: scale(1) rotate(0deg);
    }
    
    ${RewardItem}:hover &::before {
        opacity: 1;
        animation: ${pulse} 2s ease-in-out infinite;
    }
`;

function RewardsSection() {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const rewards = [
        { 
            icon: <FaCoins />, 
            name: "ClothCoins",
            description: "Earn digital currency for every donation and purchase",
            value: "5-50 coins"
        },
        { 
            icon: <FaTshirt />, 
            name: "Exclusive Swags",
            description: "Limited edition eco-friendly merchandise and apparel",
            value: "Premium"
        },
        { 
            icon: <FaTicketAlt />, 
            name: "Discount Coupons",
            description: "Special discounts on sustainable fashion brands",
            value: "Up to 30%"
        },
        { 
            icon: <FaTrophy />, 
            name: "Premium Rewards",
            description: "Exclusive access to luxury sustainable products",
            value: "VIP Only"
        }
    ];

    return (
        <Container className="rewards-section">
            <Title className="rewards-title">Available Rewards</Title>
            <Subtitle>
                Discover amazing rewards for your eco-friendly contributions. 
                Every action counts towards a sustainable future!
            </Subtitle>
            
            <RewardsGrid className="rewards-grid">
                {rewards.map((reward, index) => (
                    <RewardItem 
                        key={index} 
                        className="reward-item"
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <ValueBadge>{reward.value}</ValueBadge>
                        
                        <RewardIconWrapper>
                            <RewardIcon className="reward-icon">
                                {reward.icon}
                            </RewardIcon>
                        </RewardIconWrapper>
                        
                        <RewardName className="reward-name">
                            {reward.name}
                        </RewardName>
                        
                        <RewardDescription>
                            {reward.description}
                        </RewardDescription>
                    </RewardItem>
                ))}
            </RewardsGrid>
        </Container>
    );
}

export default RewardsSection;