import React, { useEffect } from "react";
import { Recycle, Users, Handshake, Heart } from 'lucide-react';

function StatsSection() {
    const stats = [
        { 
            number: "50K+", 
            label: "Clothes Recycled",
            icon: Recycle
        },
        { 
            number: "15K+", 
            label: "Happy Customers",
            icon: Users
        },
        { 
            number: "25+", 
            label: "Partner Brands",
            icon: Handshake
        },
        { 
            number: "100%", 
            label: "Satisfaction Rate",
            icon: Heart
        }
    ];

    const styles = {
        section: {
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
            padding: '80px 20px',
            fontFamily: 'Arial, sans-serif'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px'
        },
        statItem: {
            textAlign: 'center',
            padding: '0 20px'
        },
        iconWrapper: {
            width: '80px',
            height: '80px',
            backgroundColor: '#16a34a',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
        },
        iconWrapperHover: {
            backgroundColor: '#15803d',
            transform: 'scale(1.1)'
        },
        icon: {
            width: '40px',
            height: '40px',
            color: 'white'
        },
        number: {
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#1f2937',
            margin: '0 0 10px 0',
            transition: 'color 0.3s ease'
        },
        numberHover: {
            color: '#16a34a'
        },
        label: {
            fontSize: '18px',
            color: '#6b7280',
            fontWeight: '500',
            margin: '0 0 20px 0'
        },
        progressBar: {
            width: '100px',
            height: '4px',
            backgroundColor: '#e5e7eb',
            borderRadius: '2px',
            margin: '0 auto',
            overflow: 'hidden'
        },
        progressFill: {
            height: '100%',
            background: 'linear-gradient(90deg, #16a34a, #22c55e)',
            borderRadius: '2px',
            transition: 'width 1.5s ease-out'
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(stat => {
                        const finalValue = stat.textContent;
                        const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
                        const suffix = finalValue.replace(/[\d]/g, '');

                        if (numericValue > 0) {
                            let currentValue = 0;
                            const increment = numericValue / 30;

                            const counter = setInterval(() => {
                                currentValue += increment;
                                if (currentValue >= numericValue) {
                                    stat.textContent = finalValue;
                                    clearInterval(counter);
                                } else {
                                    stat.textContent = Math.floor(currentValue) + suffix;
                                }
                            }, 50);
                        }
                    });
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) observer.observe(statsSection);

        return () => {
            if (statsSection) observer.unobserve(statsSection);
        };
    }, []);

    const handleMouseEnter = (e) => {
        const iconWrapper = e.currentTarget.querySelector('.icon-wrapper');
        const number = e.currentTarget.querySelector('.stat-number');
        
        if (iconWrapper) {
            Object.assign(iconWrapper.style, styles.iconWrapperHover);
        }
        if (number) {
            Object.assign(number.style, styles.numberHover);
        }
    };

    const handleMouseLeave = (e) => {
        const iconWrapper = e.currentTarget.querySelector('.icon-wrapper');
        const number = e.currentTarget.querySelector('.stat-number');
        
        if (iconWrapper) {
            iconWrapper.style.backgroundColor = styles.iconWrapper.backgroundColor;
            iconWrapper.style.transform = 'scale(1)';
        }
        if (number) {
            number.style.color = styles.number.color;
        }
    };

    return (
        <section className="stats-section" style={styles.section}>
            <div style={styles.container}>
                {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    const progressWidth = index === 0 ? '85%' : 
                                        index === 1 ? '92%' : 
                                        index === 2 ? '70%' : '100%';
                    
                    return (
                        <div 
                            key={index} 
                            style={styles.statItem}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="icon-wrapper" style={styles.iconWrapper}>
                                <IconComponent style={styles.icon} />
                            </div>
                            
                            <div className="stat-number" style={styles.number}>
                                {stat.number}
                            </div>
                            
                            <div style={styles.label}>
                                {stat.label}
                            </div>
                            
                            <div style={styles.progressBar}>
                                <div 
                                    style={{
                                        ...styles.progressFill,
                                        width: progressWidth
                                    }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default StatsSection;