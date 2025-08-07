import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import Register from "./Register";
import Login from "./Login";
import Aboutus from "./Aboutus";
import Header from "../components/Header";
import HeroSection from "../components/Herosection";
import ProcessSection from "../components/ProcessSection";
import RewardsSection from "../components/RewardsSection";
import StatsSection from "../components/Records";
import Footer from "../components/Footer";

const GlobalStyle = createGlobalStyle`
    body {
        margin: 0;
        padding: 0;
        overflow-y: scroll;
        &::-webkit-scrollbar {
            width: 0.2rem;
        }
        &::-webkit-scrollbar-thumb {
            background-color: rgb(92, 184, 162);
            border-radius: 1rem;
        }
        &::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
    }
`;

const MainPage = styled.div`
    background-color: #F4F8C1;
    min-height: 100vh;
    width: 100vw;
    filter: ${({ blur }) => (blur ? "blur(5px)" : "none")};
`;

const ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 100vw;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
`;

const ModalBox = styled.div`
    background-color: white;
    padding: 2rem;
    border-radius: 20px;
    width: 400px;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;

    .close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 1.5rem;
        background: none;
        border: none;
        cursor: pointer;
        color: red;
    }
`;

// Chatbot Animations
const bounce = keyframes`
    0%, 20%, 60%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    80% { transform: translateY(-5px); }
`;

const slideUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

// Chatbot Styled Components
const ChatbotContainer = styled.div`
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
    transition: all 0.3s ease;
    
    @media (max-width: 768px) {
        bottom: 15px;
        right: 15px;
    }
`;

const ChatbotButton = styled.button`
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #16a34a, #22c55e);
    border: none;
    box-shadow: 0 4px 20px rgba(22, 163, 74, 0.3), 
                0 0 0 2px rgba(255, 255, 255, 0.8);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    animation: ${bounce} 2s infinite;

    &:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 25px rgba(22, 163, 74, 0.4), 
                    0 0 0 2px rgba(255, 255, 255, 0.9);
    }

    svg {
        color: white;
        width: 24px;
        height: 24px;
    }
`;

const ChatWindow = styled.div`
    position: absolute;
    bottom: 80px;
    right: 0;
    width: 350px;
    height: 500px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: ${slideUp} 0.3s ease;

    @media (max-width: 480px) {
        width: 300px;
        height: 450px;
        bottom: 70px;
        right: -10px;
    }
`;

const ChatHeader = styled.div`
    background: linear-gradient(135deg, #16a34a, #22c55e);
    color: white;
    padding: 16px;
    display: flex;
    align-items: center;
    justify-content: between;

    h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        flex: 1;
    }

    button {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: background-color 0.2s;

        &:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }
    }
`;

const ChatMessages = styled.div`
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #f9fafb;

    &::-webkit-scrollbar {
        width: 4px;
    }
    &::-webkit-scrollbar-thumb {
        background-color: #d1d5db;
        border-radius: 2px;
    }
`;

const Message = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 8px;
    ${props => props.isUser && 'flex-direction: row-reverse;'}

    .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        ${props => props.isUser 
            ? 'background: #3b82f6;' 
            : 'background: #16a34a;'
        }

        svg {
            width: 16px;
            height: 16px;
            color: white;
        }
    }

    .message-content {
        max-width: 70%;
        padding: 12px 16px;
        border-radius: 18px;
        font-size: 14px;
        line-height: 1.4;
        ${props => props.isUser 
            ? 'background: #3b82f6; color: white; border-bottom-right-radius: 4px;' 
            : 'background: white; color: #374151; border-bottom-left-radius: 4px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);'
        }
    }
`;

const ChatInput = styled.div`
    padding: 16px;
    background: white;
    border-top: 1px solid #e5e7eb;
    display: flex;
    gap: 12px;
    align-items: center;

    input {
        flex: 1;
        padding: 12px 16px;
        border: 1px solid #e5e7eb;
        border-radius: 24px;
        outline: none;
        font-size: 14px;
        transition: border-color 0.2s;

        &:focus {
            border-color: #16a34a;
        }
    }

    button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #16a34a;
        border: none;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.2s;

        &:hover:not(:disabled) {
            background: #15803d;
        }

        &:disabled {
            background: #d1d5db;
            cursor: not-allowed;
        }

        svg {
            width: 16px;
            height: 16px;
        }
    }
`;

const TypingIndicator = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 8px;

    .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: #16a34a;
        display: flex;
        align-items: center;
        justify-content: center;

        svg {
            width: 16px;
            height: 16px;
            color: white;
        }
    }

    .typing {
        background: white;
        padding: 12px 16px;
        border-radius: 18px;
        border-bottom-left-radius: 4px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        
        .dots {
            display: flex;
            gap: 4px;
            
            span {
                width: 6px;
                height: 6px;
                background: #9ca3af;
                border-radius: 50%;
                animation: ${bounce} 1.4s infinite ease-in-out;
                
                &:nth-child(1) { animation-delay: -0.32s; }
                &:nth-child(2) { animation-delay: -0.16s; }
                &:nth-child(3) { animation-delay: 0s; }
            }
        }
    }
`;

// Chatbot Component
function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi! I'm your sustainable fashion assistant. How can I help you today?",
            isUser: false,
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const predefinedResponses = {
        "hello": "Hello! Welcome to our sustainable fashion platform. How can I assist you?",
        "hi": "Hi there! I'm here to help you with any questions about sustainable fashion.",
        "help": "I can help you with:\n• Clothing recycling process\n• Reward points system\n• Sustainable fashion tips\n• Account information\n• General inquiries",
        "recycle": "Our recycling process is simple! Upload photos of your clothes, get them verified, and earn reward points. Would you like to know more about any specific step?",
        "rewards": "You can earn points by recycling clothes and redeem them for discounts, new sustainable items, or donate to environmental causes!",
        "process": "Here's how it works:\n1. Upload photos of clothes you want to recycle\n2. Our team verifies the items\n3. Earn reward points\n4. Redeem points for rewards!",
        "points": "Reward points are earned based on the type and condition of clothes you recycle. Better condition items earn more points!",
        "sustainable": "Sustainable fashion focuses on reducing environmental impact through recycling, upcycling, and choosing eco-friendly materials.",
        "default": "I'm here to help! You can ask me about our recycling process, rewards system, or sustainable fashion in general. What would you like to know?"
    };

    const generateResponse = (userMessage) => {
        const message = userMessage.toLowerCase();
        
        for (const [key, response] of Object.entries(predefinedResponses)) {
            if (message.includes(key)) {
                return response;
            }
        }
        
        return predefinedResponses.default;
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const userMessage = {
            id: Date.now(),
            text: inputValue,
            isUser: true,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue("");
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                text: generateResponse(inputValue),
                isUser: false,
                timestamp: new Date()
            };
            
            setIsTyping(false);
            setMessages(prev => [...prev, botResponse]);
        }, 1500);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <ChatbotContainer>
            <ChatbotButton onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <MessageCircle />}
            </ChatbotButton>

            {isOpen && (
                <ChatWindow>
                    <ChatHeader>
                        <h3>🌱 EcoFashion Assistant</h3>
                        <button onClick={() => setIsOpen(false)}>
                            <X size={18} />
                        </button>
                    </ChatHeader>

                    <ChatMessages>
                        {messages.map((message) => (
                            <Message key={message.id} isUser={message.isUser}>
                                <div className="avatar">
                                    {message.isUser ? <User /> : <Bot />}
                                </div>
                                <div className="message-content">
                                    {message.text.split('\n').map((line, index) => (
                                        <div key={index}>{line}</div>
                                    ))}
                                </div>
                            </Message>
                        ))}
                        
                        {isTyping && (
                            <TypingIndicator>
                                <div className="avatar">
                                    <Bot />
                                </div>
                                <div className="typing">
                                    <div className="dots">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </TypingIndicator>
                        )}
                    </ChatMessages>

                    <ChatInput>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask me anything..."
                            disabled={isTyping}
                        />
                        <button 
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isTyping}
                        >
                            <Send />
                        </button>
                    </ChatInput>
                </ChatWindow>
            )}
        </ChatbotContainer>
    );
}

function Main() {
    const [modalType, setModalType] = useState(null);
    const closeModal = () => setModalType(null);

    useEffect(() => {
        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }, []);

    return (
        <>
            <GlobalStyle />
            <MainPage blur={modalType !== null}>
                <Header setModalType={setModalType} />
                <HeroSection />
                <ProcessSection />
                <RewardsSection />
                <StatsSection />
                <Footer />
            </MainPage>

            {/* Floating Chatbot - stays fixed while scrolling */}
            <Chatbot />

            {modalType && (
                <ModalOverlay>
                    <ModalBox>
                        <button className="close" onClick={closeModal}>×</button>
                        {modalType === "login" && <Login />}
                        {modalType === "register" && <Register />}
                        {modalType === "about" && <Aboutus />}
                    </ModalBox>
                </ModalOverlay>
            )}
        </>
    );
}

export default Main;