import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { 
    FaUser, 
    FaStore, 
    FaShoppingCart, 
    FaUserCircle, 
    FaTachometerAlt, 
    FaBox, 
    FaCog, 
    FaSignOutAlt,
    FaLeaf,
    FaInfoCircle,
    FaBell
} from 'react-icons/fa';

// Animations
const slideDown = keyframes`
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

const glowPulse = keyframes`
    0%, 100% {
        box-shadow: 0 0 5px rgba(240, 243, 55, 0.3);
    }
    50% {
        box-shadow: 0 0 20px rgba(240, 243, 55, 0.6), 0 0 30px rgba(240, 243, 55, 0.4);
    }
`;

const float = keyframes`
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-3px); }
`;

const HeaderContainer = styled.div`
    background: linear-gradient(135deg, #38883a 0%, #2d6b2f 100%);
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 40px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: visible;
    z-index: 1000;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        transform: translateX(-100%);
        transition: transform 0.6s;
    }
    
    &:hover::before {
        transform: translateX(100%);
    }
`;

const Logo = styled.div`
    font-size: 1.8rem;
    font-weight: bold;
    color: #F4F8C1;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    animation: ${float} 3s ease-in-out infinite;
    cursor: pointer;
    transition: all 0.3s ease;
    position: absolute;
    left: 40px;
    display: flex;
    align-items: center;
    gap: 10px;
    
    &:hover {
        transform: scale(1.05);
        color: rgb(240, 243, 55);
    }
`;

const Tabs = styled.div`
    display: flex;
    gap: 1rem;
    align-items: center;
`;

const TabButton = styled.button`
    padding: 12px 20px;
    background: none;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1.05rem;
    font-weight: 500;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
    
    &::after {
        content: '';
        position: absolute;
        bottom: 5px;
        left: 50%;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, rgb(240, 243, 55), rgb(220, 223, 35));
        transition: all 0.3s ease;
        transform: translateX(-50%);
    }
    
    &:hover {
        color: rgb(240, 243, 55);
        transform: translateY(-2px);
        text-shadow: 0 0 10px rgba(240, 243, 55, 0.5);
    }
    
    &:hover::after {
        width: 100%;
    }
    
    &:active {
        transform: translateY(0px);
    }
`;

const DashboardContainer = styled.div`
    position: absolute;
    right: 40px;
    display: flex;
    align-items: center;
    gap: 1rem;
    z-index: 1001;
`;

const ProfileButton = styled.button`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(145deg, #F4F8C1, #e6f0a3);
    border: 3px solid rgb(240, 243, 55);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    color: #38883a;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    position: relative;
    overflow: hidden;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(circle, rgba(240, 243, 55, 0.3), transparent);
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    &:hover {
        transform: scale(1.1) rotate(5deg);
        box-shadow: 0 8px 25px rgba(240, 243, 55, 0.4);
    }
    
    &:hover::before {
        opacity: 1;
    }
`;

const DropdownMenu = styled.div`
    position: absolute;
    top: 60px;
    right: 0;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(244, 248, 193, 0.95));
    backdrop-filter: blur(10px);
    border-radius: 15px;
    padding: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(240, 243, 55, 0.3);
    min-width: 200px;
    z-index: 1002;
    animation: ${slideDown} 0.3s ease-out;
    
    &::before {
        content: '';
        position: absolute;
        top: -8px;
        right: 20px;
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-bottom: 8px solid rgba(255, 255, 255, 0.95);
    }
`;

const DropdownItem = styled.button`
    width: 100%;
    padding: 12px 16px;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    border-radius: 8px;
    margin-bottom: 5px;
    color: #333;
    font-weight: 500;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 0.95rem;
    
    &:hover {
        background: linear-gradient(90deg, rgba(240, 243, 55, 0.2), rgba(240, 243, 55, 0.1));
        transform: translateX(5px);
        color: #38883a;
    }
    
    &:last-child {
        margin-bottom: 0;
        color: #e74c3c;
        
        &:hover {
            background: linear-gradient(90deg, rgba(231, 76, 60, 0.1), rgba(231, 76, 60, 0.05));
            color: #c0392b;
        }
    }
`;

const NotificationBadge = styled.div`
    position: absolute;
    top: -5px;
    right: -5px;
    width: 20px;
    height: 20px;
    background: linear-gradient(45deg, #e74c3c, #c0392b);
    border-radius: 50%;
    color: white;
    font-size: 0.7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    animation: ${glowPulse} 2s infinite;
`;

function Header({ setModalType }) {
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(true); // This would come from your auth state
    const [notifications] = useState(3); // This would come from your notification state

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showDropdown && !event.target.closest('.dashboard-container')) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showDropdown]);

    const handleLogout = () => {
        setIsLoggedIn(false);
        setShowDropdown(false);
        // Add your logout logic here
    };

    return (
        <HeaderContainer>
            <Logo onClick={() => navigate("/")}>
                <FaLeaf />
                EcoMarket
            </Logo>
            
            <Tabs>
                <TabButton onClick={() => navigate("/about")}>
                    <FaInfoCircle />
                    About Us
                </TabButton>
                <TabButton onClick={() => navigate("/sell")}>
                    <FaStore />
                    Sell Products
                </TabButton>
                <TabButton onClick={() => navigate("/buy")}>
                    <FaShoppingCart />
                    Buy Products
                </TabButton>
                
                {isLoggedIn ? (
                    <DashboardContainer className="dashboard-container">
                        <ProfileButton 
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <FaUserCircle />
                            {notifications > 0 && (
                                <NotificationBadge>{notifications}</NotificationBadge>
                            )}
                        </ProfileButton>
                        
                        {showDropdown && (
                            <DropdownMenu>
                                <DropdownItem onClick={() => navigate("/profile")}>
                                    <FaUser /> My Profile
                                </DropdownItem>
                                <DropdownItem onClick={() => navigate("/dashboard")}>
                                    <FaTachometerAlt /> Dashboard
                                </DropdownItem>
                                <DropdownItem onClick={() => navigate("/orders")}>
                                    <FaBox /> My Orders
                                </DropdownItem>
                                <DropdownItem onClick={() => navigate("/settings")}>
                                    <FaCog /> Settings
                                </DropdownItem>
                                <DropdownItem onClick={handleLogout}>
                                    <FaSignOutAlt /> Logout
                                </DropdownItem>
                            </DropdownMenu>
                        )}
                    </DashboardContainer>
                ) : (
                    <>
                        <TabButton onClick={() => setModalType("login")}>
                            Login
                        </TabButton>
                        <TabButton onClick={() => setModalType("register")}>
                            Register
                        </TabButton>
                    </>
                )}
            </Tabs>
        </HeaderContainer>
    );
}

export default Header;